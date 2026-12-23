"""Start the whole app with one command:  python run.py

Extra options go to the dev server, for example:  python run.py --host

This project is a Vite frontend (npm run dev). It has no backend and no Python
packages, so there is nothing to put in a .venv.
"""

import hashlib
import os
import re
import shutil
import signal
import subprocess
import sys
import threading
import time
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODULES = ROOT / "node_modules"
LOCK_FILE = ROOT / "package-lock.json"
# Kept inside node_modules so that deleting the packages deletes the hash too.
HASH_FILE = MODULES / ".run-hash"
WINDOWS = os.name == "nt"


def say(message):
    print(message, flush=True)


def fail(message):
    say("\n" + message)
    sys.exit(1)


# ---------- Checks ----------

def check_tools():
    """Return the npm command, or stop if Node.js or npm is missing or too old."""
    node = shutil.which("node")
    if not node:
        fail("Node.js is not installed. Download the LTS version: https://nodejs.org/en/download")
    npm = shutil.which("npm.cmd" if WINDOWS else "npm")
    if not npm:
        fail("npm is not installed. It comes with Node.js: https://nodejs.org/en/download")

    # Vite 8 needs Node 20.19+ or 22.12+.
    version = subprocess.run([node, "--version"], stdout=subprocess.PIPE, text=True).stdout.strip()
    match = re.match(r"v(\d+)\.(\d+)", version)
    if match:
        major, minor = int(match.group(1)), int(match.group(2))
        if not ((major == 20 and minor >= 19) or (major, minor) >= (22, 12)):
            fail(f"Node.js {version} is too old. This project needs 20.19+ or 22.12+.\n"
                 "Download the LTS version: https://nodejs.org/en/download")
    return npm


def read_env(path):
    """Read KEY=value lines from an env file."""
    values = {}
    if path.is_file():
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            key, equals, value = line.strip().partition("=")
            if equals and not key.startswith("#"):
                values[key.replace("export ", "").strip()] = value.strip().strip("\"'")
    return values


def check_env():
    """If the project has a .env.example, every key in it must have a value."""
    needed = read_env(ROOT / ".env.example")
    have = {**read_env(ROOT / ".env"), **read_env(ROOT / ".env.local"), **os.environ}
    missing = [key for key in needed if not have.get(key)]
    if missing:
        fail("Some settings are missing. Add these to the .env file in the project folder:\n"
             + "\n".join(f"  {key}=" for key in missing))


# ---------- Processes ----------

def start(command, **options):
    """Start a command in its own group, so only run.py reacts to Ctrl+C."""
    if WINDOWS:
        options["creationflags"] = subprocess.CREATE_NEW_PROCESS_GROUP
    else:
        options["start_new_session"] = True
    return subprocess.Popen(command, cwd=ROOT, stdin=subprocess.DEVNULL, **options)


def stop(process):
    """Stop a command and everything it started."""
    if process.poll() is not None:
        return
    if WINDOWS:
        # In its own group too, so a second Ctrl+C cannot kill the cleanup.
        subprocess.run(["taskkill", "/PID", str(process.pid), "/T", "/F"],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                       creationflags=subprocess.CREATE_NEW_PROCESS_GROUP)
    else:
        os.killpg(process.pid, signal.SIGTERM)
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            os.killpg(process.pid, signal.SIGKILL)
    process.wait()


def wait_for(process):
    """Wait for a command to end. Always stop it if we are interrupted."""
    try:
        while process.poll() is None:  # short sleeps keep Ctrl+C working on Windows
            time.sleep(0.2)
        return process.returncode
    finally:
        stop(process)


# ---------- Packages ----------

def dependency_hash():
    digest = hashlib.sha256()
    for path in (ROOT / "package.json", LOCK_FILE):
        if path.is_file():
            # Ignore line endings, which Git can change on Windows.
            digest.update(path.read_bytes().replace(b"\r\n", b"\n"))
    return digest.hexdigest()


def install_packages(npm):
    saved = HASH_FILE.read_text().strip() if HASH_FILE.is_file() else None
    if saved == dependency_hash():
        say("Packages are ready. Starting...")
        return

    if saved:
        say("The package list changed. Downloading packages...")
    elif MODULES.exists():
        say("No finished download found. Doing a clean download...")
    else:
        say("Downloading packages...")

    HASH_FILE.unlink(missing_ok=True)
    if LOCK_FILE.is_file():
        command = [npm, "ci"]  # removes node_modules first, so it is always a clean install
    else:
        if MODULES.exists():
            shutil.rmtree(MODULES)
        command = [npm, "install"]

    if wait_for(start(command + ["--no-audit", "--no-fund"])) != 0:
        fail("The download failed. See the npm message above, then run this again.\n"
             "- No internet? Check your connection.\n"
             "- EPERM or EBUSY? Close any other dev server for this project.\n"
             "- package.json and package-lock.json do not match? Run: npm install")

    HASH_FILE.write_text(dependency_hash())  # only after a successful install
    say("Packages are ready. Starting...")


# ---------- Dev server ----------

def show_output(process, open_browser):
    """Print the server's output and open the browser when it shows its URL."""
    opened = False
    for line in process.stdout:
        sys.stdout.buffer.write(line)
        sys.stdout.buffer.flush()
        text = re.sub(r"\x1b\[[0-9;]*m", "", line.decode("utf-8", "replace"))
        match = re.search(r"Local:\s+(https?://\S+)", text)
        if match and not opened:
            opened = True
            say(f"\nThe app is running at {match.group(1)}\nPress Ctrl+C to stop.\n")
            if open_browser:
                webbrowser.open(match.group(1))


def run_server(npm, options):
    process = start([npm, "run", "dev", "--"] + options,
                    stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    # With --open, Vite opens the browser itself.
    open_browser = not any(option.startswith("--open") for option in options)
    reader = threading.Thread(target=show_output, args=(process, open_browser), daemon=True)
    reader.start()
    code = wait_for(process)
    reader.join(timeout=2)
    return code


STOP_SIGNALS = [getattr(signal, name) for name in ("SIGINT", "SIGTERM", "SIGHUP", "SIGBREAK")
                if hasattr(signal, name)]


def interrupt(*_):
    for number in STOP_SIGNALS:  # stop once; ignore repeated Ctrl+C during cleanup
        signal.signal(number, signal.SIG_IGN)
    raise KeyboardInterrupt


def main():
    # Closing the terminal or a normal "kill" should clean up like Ctrl+C does.
    for number in STOP_SIGNALS:
        signal.signal(number, interrupt)

    npm = check_tools()
    check_env()
    install_packages(npm)
    return run_server(npm, sys.argv[1:])


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        say("\nStopped.")
        sys.exit(0)
