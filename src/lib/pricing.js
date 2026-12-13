/**
 * PRICING HELPERS
 * -------------------------------------------------------------------------
 * All prices come from src/config/pricing.json. Never type a price into a page:
 * read it with these helpers so prices change in one place.
 */
import pricing from '../config/pricing.json'

export { pricing }
export const currencies = ['KES', 'USD']

export function getOffer(id) {
  const o = pricing.offers[id]
  if (!o) throw new Error(`Unknown pricing offer "${id}" (see src/config/pricing.json)`)
  return o
}

const nf = new Intl.NumberFormat('en-US')

/** [12000] → "KES 12,000"   [12000, 20000] → "KES 12,000 to 20,000" */
export function formatAmount(values, currency) {
  const [from, to] = values
  return to != null && to !== from ? `${currency} ${nf.format(from)} to ${nf.format(to)}` : `${currency} ${nf.format(from)}`
}

export function tierPrice(tier, currency) {
  return formatAmount(currency === 'KES' ? tier.kes : tier.usd, currency)
}

export function otherCurrency(currency) {
  return currency === 'KES' ? 'USD' : 'KES'
}

/** "per month" and "minimum 3 months" style suffix for an offer. */
export function unitText(offer) {
  return offer.unit ? `a ${offer.unit}` : ''
}

/** Monthly ad spend ranges for the mini-audit form, with KES shown next to USD. */
export function spendLabel(usdFrom, usdTo) {
  const k = (n) => nf.format(n * pricing.kesPerUsd)
  if (usdFrom == null) return `Under USD ${nf.format(usdTo)} (about KES ${k(usdTo)})`
  if (usdTo == null) return `Over USD ${nf.format(usdFrom)} (about KES ${k(usdFrom)})`
  return `USD ${nf.format(usdFrom)} to ${nf.format(usdTo)} (about KES ${k(usdFrom)} to ${k(usdTo)})`
}
