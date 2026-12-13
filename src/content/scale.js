// /scale hub copy. Detailed copy for each tab lives in ecommerce.js and leadgen.js.
export const scale = {
  hero: {
    eyebrow: 'Scale',
    title: 'Find out which ads make money.',
    body: 'Already running ads? Find out which ones make money and where your next budget should go.',
  },
  tabs: [
    {
      key: 'ecommerce',
      label: 'Online store',
      to: '/scale/ecommerce',
      heading: 'For stores that sell online',
      body: 'We check what Meta, Google and TikTok report against your real orders, fix the tracking, and show which ads make money after costs.',
      points: [
        'Platform sales add up to more than your store took',
        'You cannot say what it costs to win a new customer',
        'You scaled spend, and profit did not grow',
      ],
      cta: 'See the online store page',
    },
    {
      key: 'leadgen',
      label: 'Lead generation',
      to: '/scale/lead-generation',
      heading: 'For businesses that sell through enquiries',
      body: 'We connect your ads to your CRM (the system where you keep customer records) so you see which campaigns bring customers, not just form fills.',
      points: [
        'Marketing reports many leads, sales finds few real ones',
        'Cost per lead is falling but revenue is not rising',
        'Your CRM does not record which ad a lead came from',
      ],
      cta: 'See the lead generation page',
    },
  ],
  steps: {
    eyebrow: 'The Scale path',
    title: 'Check, then foundation, then scale.',
    items: [
      { title: 'Check', body: 'Profit Audit: compare platform numbers with real orders and costs.', id: 'profitAudit' },
      { title: 'Foundation', body: 'Tracking and Data Setup: fix the tracking so every number can be trusted.', id: 'trackingSetup' },
      { title: 'Scale', body: 'Scale Sprint and Oversight Retainer: move budget and keep the numbers honest.', id: 'scaleSprint' },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Proposed prices for the Scale path',
    intro: 'Pick your currency. Final prices are confirmed on a call before any work starts.',
  },
}
