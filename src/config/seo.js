/**
 * PAGE TITLES & META DESCRIPTIONS
 * -------------------------------------------------------------------------
 * One focus phrase per page. Used by the app at runtime AND by
 * scripts/postbuild.mjs to write static HTML for each page, so that
 * link previews (WhatsApp, LinkedIn, Google) show the right title and description.
 * Plain JavaScript only in this file (it is also read by Node at build time).
 */
export const seo = {
  '/': {
    title: 'Calibre Data Co | Start, grow and scale your business with technology',
    description:
      'Calibre Data Co helps you set up the tools, tracking and numbers your business needs at every stage, from your first sale to your tenth location. Kenya and Africa first.',
  },
  '/start': {
    title: 'Starting a Business in Kenya: Free Starter Kit | Calibre Data Co',
    description:
      'Test your business idea and track your first sales with simple tools. Get the free Starter Kit, or join the Start Workshop.',
  },
  '/go-digital': {
    title: 'Take Your Business Online: Free Digital Check | Calibre Data Co',
    description:
      'Selling on WhatsApp, Instagram or from a shop? Get online, set up simple tracking and find out what works. Start with a free digital check.',
  },
  '/scale': {
    title: 'Scale Your Business: Ads, Tracking and Profit | Calibre Data Co',
    description:
      'Already running ads? Find out which ones make money and where your next budget should go. Online stores and lead-generation businesses.',
  },
  '/scale/ecommerce': {
    title: 'Online Store Tracking and Profit Audit | Calibre Data Co',
    description:
      'Platform ROAS says one thing, your bank says another. We check your ad numbers against real orders, fix tracking and show where the next budget should go.',
  },
  '/scale/lead-generation': {
    title: 'Lead Generation Tracking and Closed-Loop Measurement | Calibre Data Co',
    description:
      'Stop paying for leads that never buy. We connect your ads to your CRM so you see cost per customer, not just cost per lead.',
  },
  '/how-we-work': {
    title: 'How We Work: Check, Foundation, Scale | Calibre Data Co',
    description:
      'Three steps for every business stage: check what you have, build the foundation, then scale on evidence. What you get, what we need from you.',
  },
  '/results': {
    title: 'Results | Calibre Data Co',
    description:
      'Pilot results are coming soon. Every case study will show the client type, the problem, what we did and the numbers before and after.',
  },
  '/free-tools': {
    title: 'Free Tools for Business Owners | Calibre Data Co',
    description:
      'Free resources for starting, going digital and scaling: the Starter Kit, a digital check, a mini-audit and a break-even ROAS calculator.',
  },
  '/about': {
    title: 'About Calibre Data Co | Technology for entrepreneurs',
    description:
      'Why Calibre Data Co exists: more entrepreneurs and sustainable, profitable businesses, with technology at the core.',
  },
  '/free-mini-audit': {
    title: 'Free Mini-Audit of Your Ads and Tracking | Calibre Data Co',
    description:
      'Get a free, personalised review of your ad tracking and numbers within 3 business days.',
  },
  '/book': {
    title: 'Book a Call | Calibre Data Co',
    description:
      'Book a 30-minute call to talk through where your business is and what to do next. No obligation.',
  },
  '/contact': {
    title: 'Contact Calibre Data Co',
    description: 'Message us on WhatsApp, send an email or book a call.',
  },
  '/insights': {
    title: 'Insights on Tracking, Attribution and Measurement | Calibre Data Co',
    description:
      'Short, practical articles on tracking, lead quality, attribution and making decisions on numbers you can trust.',
  },
  '/privacy': {
    title: 'Privacy Policy | Calibre Data Co',
    description: 'How Calibre Data Co collects, uses and protects personal data on this website.',
  },
  '/terms': {
    title: 'Terms of Use | Calibre Data Co',
    description: 'Terms of use for the Calibre Data Co website.',
  },
}

export const fallbackSeo = seo['/']
