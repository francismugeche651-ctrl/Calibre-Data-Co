// Main navigation. "Book a call" is always shown as a button in the header.
export const mainNav = [
  { label: 'Start', to: '/start' },
  { label: 'Go Digital', to: '/go-digital' },
  { label: 'Scale', to: '/scale' },
  { label: 'How we work', to: '/how-we-work' },
  { label: 'Results', to: '/results' },
  { label: 'Free tools', to: '/free-tools' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
]

export const footerNav = [
  {
    title: 'Choose your path',
    links: [
      { label: 'Start', to: '/start' },
      { label: 'Go Digital', to: '/go-digital' },
      { label: 'Scale', to: '/scale' },
      { label: 'Online stores', to: '/scale/ecommerce' },
      { label: 'Lead generation', to: '/scale/lead-generation' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'How we work', to: '/how-we-work' },
      { label: 'Results', to: '/results' },
      { label: 'Free tools', to: '/free-tools' },
      { label: 'About', to: '/about' },
      { label: 'Insights', to: '/insights' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Book a call', to: '/book' },
      { label: 'Free Starter Kit', to: '/start#starter-kit' },
      { label: 'Free mini-audit', to: '/free-mini-audit' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
