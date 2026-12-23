import { nav } from '../content'

/** TEMPORARY: empty anchors so the navbar can be tested. Each one is replaced
    by its real section after the first review. */
export default function PreviewStubs() {
  return nav.links.slice(1).map(({ id, label }) => (
    <section
      key={id}
      id={id}
      className="flex min-h-[80svh] items-center justify-center border-t border-dashed border-white/15 text-pale"
    >
      <p>{label}: not built yet</p>
    </section>
  ))
}
