/** All site copy lives here. Edit text in this file, not in the components.
    Words inside <i>...</i> become the serif accent words with a yellow underline. */

export const nav = {
  name: 'Angel Camus',
  links: [
    { href: '#do', label: 'What I do' },
    { href: '#work', label: 'Work' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
  ],
  cta: { href: '#contact', label: 'Contact me' },
}

export const hero = {
  line1: "Hi, I'm Angel.",
  line2: 'I design, code and',
  /** The first word is the one search engines and screen readers get. */
  words: ['edit.', 'design.', 'code.'],
  sub: 'Full-stack developer, graphic designer and video editor in Manila.',
  primary: { href: '#work', label: 'See my work' },
  secondary: { href: '#contact', label: 'Work with me' },
  portrait: { src: '/assets/me/angel.png', alt: 'Portrait of Angel Camus', label: 'Add photo: me/angel.png' },
  cursor: 'Angel',
  facts: [
    { title: 'Chief Operating Officer', detail: 'Otter Software Systems' },
    { title: 'BS Computer Science', detail: 'Pamantasan ng Lungsod ng Maynila' },
    { title: "Consistent Dean's Lister", detail: '2022 to present' },
  ],
}

/** The code card in the hero: [text, color role] pairs, line by line. */
export const heroCode: [string, 'keyword' | 'name' | 'key' | 'string' | 'plain'][][] = [
  [['const ', 'keyword'], ['angel', 'name'], [' = {', 'plain']],
  [['  builds', 'key'], [': ', 'plain'], ['"systems"', 'string'], [',', 'plain']],
  [['  city', 'key'], [': ', 'plain'], ['"Manila"', 'string']],
  [['}', 'plain']],
]

export const whatIDo = {
  title: 'One person for the <i>design</i>, the <i>code</i> and the <i>cut</i>.',
  cards: [
    { icon: 'web', tone: 'blue', title: 'Web systems', text: 'Dashboards, queues, stores and portals, from database to screen.' },
    { icon: 'mobile', tone: 'powder', title: 'Mobile apps', text: 'Apps for clients, including a mobile version of the A&J Luxury website.' },
    { icon: 'design', tone: 'navy', title: 'Graphic design', text: 'Event graphics, decks, primers and certificates.' },
    { icon: 'video', tone: 'mist', title: 'Video editing', text: 'Video and photo edits, from concept to final render, since 2024.' },
  ],
} as const
