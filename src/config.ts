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
  github: 'https://github.com/Gaia-PBC',
  // Add the real profile URLs when they exist; the footer renders them only when set.
  founderLinkedin: null as string | null,
  companyLinkedin: null as string | null,
  website: 'https://gaiapbc.com',
  stage: 'Pre-demo, self-funded. Riverflow demo in progress.',
  updated: '2026-12-22',
  updatedDisplay: 'December 22, 2026',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/riverflow', label: 'Riverflow' },
  { href: '/about', label: 'About' },
] as const;
