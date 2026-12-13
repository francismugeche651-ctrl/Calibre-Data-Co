/**
 * SHARED COPY used on several pages.
 * Edit text here; layout lives in src/components.
 */

// One call to action per path. The key is the path value sent to analytics.
export const pathCtas = {
  start: { label: 'Get the free Starter Kit', to: '/start#starter-kit', trackId: 'starter_kit' },
  go_digital: { label: 'Get a free digital check', to: '/book?path=go_digital&type=digital_check', trackId: 'digital_check' },
  scale: { label: 'Get a free mini-audit', to: '/free-mini-audit', trackId: 'mini_audit' },
  // Pages that belong to no single path (home, about, insights…) end with a call.
  general: { label: 'Book a call', to: '/book', trackId: 'book_call' },
}

export const ctas = {
  primary: { label: 'Book a call', short: 'Book a call', to: '/book' },
}

export const paths = [
  {
    key: 'start',
    name: 'Start',
    to: '/start',
    audience: 'I’m starting out',
    card: 'Starting a business? Learn to test your idea and track your first sales with simple tools.',
    button: 'Get the free Starter Kit',
    icon: 'sprout',
  },
  {
    key: 'go_digital',
    name: 'Go Digital',
    to: '/go-digital',
    audience: 'I’m going digital',
    card: 'Selling on WhatsApp, Instagram or from a shop? Get online and find out what works.',
    button: 'Get a free digital check',
    icon: 'smartphone',
  },
  {
    key: 'scale',
    name: 'Scale',
    to: '/scale',
    audience: 'I want to scale',
    card: 'Already running ads? Find out which ones make money and where your next budget should go.',
    button: 'Get a free mini-audit',
    icon: 'trending-up',
  },
]

// Check → Foundation → Scale
export const processSteps = [
  {
    key: 'check',
    step: '01',
    title: 'Check',
    oneLine: 'Look at what you have today and find what is missing, broken or costing you money.',
  },
  {
    key: 'foundation',
    step: '02',
    title: 'Foundation',
    oneLine: 'Set up the tools, tracking and numbers your business needs at its stage.',
  },
  {
    key: 'scale',
    step: '03',
    title: 'Scale',
    oneLine: 'Grow on evidence: put money and effort where the numbers show it pays.',
  },
]

export const agencyNote = {
  title: 'We work alongside your agency, not instead of it.',
  body: "Already have an agency or freelancer running your ads? Good. We don't buy media or take over your accounts. We make sure the numbers they optimise against are real, and give you an independent view of what's working. Most agencies welcome it, because better data makes their work look as good as it actually is.",
}
