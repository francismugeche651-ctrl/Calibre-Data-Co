/**
 * What each priced offer is. Prices are NOT here: they live in src/config/pricing.json.
 * [DRAFT] Scopes below are written from the brief's offer names. Confirm them before launch.
 */
export const offerCopy = {
  startWorkshop: {
    summary: 'A hands-on session where you test your business idea and set up a simple way to track your first sales.',
  },
  starterSetup: {
    summary: 'We set up the basics for you: a simple sales record and tracking for your first customers and enquiries.',
  },
  digitalFoundations: {
    summary: 'Get your business online properly, with a way to take orders and enquiries, and tracking so you can see what works.',
    includes: [
      'Review of how you sell today (WhatsApp, Instagram, shop)',
      'A simple online presence that takes orders or enquiries',
      'Basic tracking of visits, enquiries and sales',
      'A short guide so you can run it yourself',
    ],
  },
  profitAudit: {
    summary: 'We check what your ad platforms report against your real orders and costs, and show which ads make money.',
    includes: ['Platform numbers compared with real orders', 'A written report with a ranked fix list', 'A walkthrough call'],
  },
  trackingSetup: {
    summary: 'We fix your tracking so your platforms and reports use real sales and real customers.',
    includes: ['Tag Manager and GA4 set up or repaired', 'Sales and lead events sent to ad platforms', 'One dashboard, tested and documented'],
  },
  scaleSprint: {
    summary: 'A short, focused sprint to act on what the numbers show: move budget, run tests and read the results.',
  },
  oversightRetainer: {
    summary: 'A monthly review of your numbers and budget, with an independent view of your agency or team.',
  },
}
