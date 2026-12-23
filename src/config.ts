export const site = {
  legalName: 'Gaia Advanced Intelligence Alliance, PBC',
  shortName: 'Gaia PBC',
  tagline: 'Energy-efficient AI → for a better future.',
  description:
    'Gaia Advanced Intelligence Alliance, PBC is a research company developing energy-efficient AI for a better future, with an emphasis on continual learning, few-shot learning, interpretability, and reliability.',
  email: 'leo@gaiapbc.com',
  founder: 'Leo',
  founderTitle: 'Founder',
  cofounder: 'Vishnu',
  cofounderTitle: 'Technical co-founder',
  cofounderEmail: 'vishnu@gaiapbc.com',
  cofounderGithub: 'https://github.com/vpamrit/',
  github: 'https://github.com/Gaia-PBC',
  // Add the real profile URLs when they exist; the footer renders them only when set.
  founderLinkedin: null as string | null,
  companyLinkedin: null as string | null,
  website: 'https://gaiapbc.com',
  stage: 'Pre-demo, self-funded. Riverflow demo in progress.',
  updated: '2026-12-22',
  updatedDisplay: 'December 22, 2026',
} as const;

export const heroImage = {
  name: 'Marc Zimmer',
  src: '/marc-zimmer-2400.webp',
  srcset: '/marc-zimmer-1200.webp 1200w, /marc-zimmer-2400.webp 2400w',
  width: 2400,
  height: 1600,
} as const;

export const currentRecord = [
  { label: 'Stage', value: 'Pre-demo' },
  { label: 'Funding', value: 'Self-funded' },
  { label: 'Next', value: 'Airgapped local-LLM lab' },
  { label: 'Updated', value: site.updatedDisplay },
] as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/riverflow', label: 'Riverflow' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
] as const;
