/** TEMPORARY: empty anchors so the nav can be tested. Each one is replaced by
    its real section after the first review. */
export default function PreviewStubs() {
  return ['Work', 'Experience', 'Skills', 'Contact'].map((label) => (
    <section
      key={label}
      id={label.toLowerCase()}
      className="flex min-h-[70svh] items-center justify-center border-t border-dashed border-powder text-muted"
    >
      <p>{label}: not built yet</p>
    </section>
  ))
}
