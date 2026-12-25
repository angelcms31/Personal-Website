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
  mascot: { src: '/assets/me/angel-mascot.svg', alt: 'Cartoon of Angel in a navy cap, sunglasses and a denim jacket, arms crossed' },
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

export type ProjectId = 'dental' | 'queue' | 'selae' | 'comfy' | 'palmingo'

export type Project = {
  id: ProjectId
  tone: 'mist' | 'powder' | 'sky' | 'blue' | 'navy'
  title: string
  text: string
  tech: string
  /** Shown in the "View project" window once the file exists. */
  screenshot: string
  details: string[]
  /** Leave empty until there is a public link; the button is then hidden. */
  github: string
  live: string
}

export const work = {
  title: 'Selected <i>work</i>',
  note: 'Systems for a government office, student groups, shops and my own thesis.',
  view: 'View project',
  noLinks: 'No public links yet.',
  projects: [
    {
      id: 'dental',
      tone: 'mist',
      title: 'Dental <i>imaging</i>',
      text: 'My thesis. An Enhanced Slime Mould Algorithm that segments panoramic dental images, benchmarked on 300 images.',
      tech: 'Python, FastAPI, YOLOv8, React',
      screenshot: '/assets/work/dental.png',
      details: ['Segments panoramic dental images', 'Uses an Enhanced Slime Mould Algorithm', 'Benchmarked on 300 images'],
      github: '',
      live: '',
    },
    {
      id: 'queue',
      tone: 'powder',
      title: 'NBI <i>queue</i>',
      text: 'Kiosk registration, live queue updates and email notifications for the Cybercrime Division.',
      tech: 'Node.js, React, Supabase, Socket.io',
      screenshot: '/assets/work/nbi-queue.png',
      details: ['Kiosk registration', 'Live queue updates', 'Email notifications'],
      github: '',
      live: '',
    },
    {
      id: 'selae',
      tone: 'sky',
      title: 'SELAE',
      text: 'Event check-in for student organizations, with ID scanning and turnout forecasts.',
      tech: 'React, Node.js, Supabase, Tesseract.js',
      screenshot: '/assets/work/selae.png',
      details: ['Event check-in for student organizations', 'ID scanning', 'Turnout forecasts'],
      github: '',
      live: '',
    },
    {
      id: 'comfy',
      tone: 'blue',
      title: 'Comfy<i>&Co</i>',
      text: 'An online furniture store with an admin panel and delivery fees that adjust to every order.',
      tech: 'React, TypeScript, FastAPI, Supabase',
      screenshot: '/assets/work/comfyco.png',
      details: ['Online furniture store', 'Admin panel', 'Delivery fees that adjust to every order'],
      github: '',
      live: '',
    },
    {
      id: 'palmingo',
      tone: 'navy',
      title: 'Palmingo',
      text: 'Two-way translation between American Sign Language and text, with lessons built in.',
      tech: 'Python, FastAPI, React, WebSockets',
      screenshot: '/assets/work/palmingo.png',
      details: ['American Sign Language to text', 'Text to American Sign Language', 'Lessons built in'],
      github: '',
      live: '',
    },
  ] as Project[],
  more: [
    { title: 'PLM Research Management System', text: "Recording, reporting and searching the university's research output" },
    { title: 'Inventory Management System', text: 'Live stock tracking for Matthew & Melka and Ken Samudio' },
    { title: 'Soluna compiler', text: 'A custom programming language, built in Python' },
  ],
}

export const experience = {
  title: "Where I've <i>worked</i>",
  note: 'Most of these are happening at the same time, alongside my final year at PLM.',
  rows: [
    {
      date: '2026 to now',
      role: 'COO, Otter Software Systems',
      text: 'I run operations for a DTI-registered student startup, lead its website, and organized Otter Camp Season 1.',
    },
    {
      date: 'Jun 2026 to now',
      role: 'Volunteer and former intern, NBI',
      text: 'Built the queue management system for the Cybercrime Division and gave IT and admin support.',
    },
    {
      date: 'Aug 2026 to now',
      role: 'Graphic designer, PLM CISTM Student Council',
      text: 'Publication materials and event graphics for the college.',
    },
    {
      date: '2024 to now',
      role: 'Freelance editor and developer',
      text: 'Video and photo editing since 2024. Web and mobile apps for clients since 2026.',
    },
  ],
}

export const skills = {
  toolsTitle: 'Tools I <i>use</i>',
  groups: [
    { name: 'Web', tools: ['React', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'Vite', 'WebSockets'] },
    { name: 'Languages', tools: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'C', 'C++'] },
    { name: 'AI and data', tools: ['TensorFlow', 'MediaPipe', 'YOLOv8', 'Scikit-learn', 'PostgreSQL', 'Supabase'] },
    { name: 'Design and teamwork', tools: ['Figma', 'Canva', 'GitHub', 'Google Workspace'] },
  ],
  awardsTitle: 'School and <i>awards</i>',
  awards: [
    { title: "Consistent Dean's Lister", detail: 'PLM, BS Computer Science' },
    { title: 'Computer Systems Servicing NC II', detail: 'TESDA, 2025' },
    { title: 'With High Honors, Work Immersion Award', detail: 'Holy Child Catholic School, 2022' },
  ],
  cv: { href: '/assets/resume/Angel-Camus-CV.pdf', label: 'Download CV', missing: 'CV coming soon' },
}

export const contact = {
  title: 'Have a project <i>in mind?</i>',
  sub: 'Tell me about the system, app, graphic or video you need.',
  email: 'gelyn0731@gmail.com',
  copied: 'Copied!',
  footer: ['Angel Lyn R. Camus', 'Manila, Philippines', '© 2026'],
}
