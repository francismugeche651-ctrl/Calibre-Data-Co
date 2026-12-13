import { Check, Info } from 'lucide-react'
import { Container, Section, SectionHeading } from '../ui/Layout'
import Reveal from '../ui/Reveal'
import CurrencyToggle from './CurrencyToggle'
import { useCurrency } from './CurrencyContext'
import { getOffer, otherCurrency, pricing, tierPrice, unitText } from '../../lib/pricing'
import { offerCopy } from '../../content/offers'

function OfferCard({ id }) {
  const { currency } = useCurrency()
  const offer = getOffer(id)
  const copy = offerCopy[id]
  const alt = otherCurrency(currency)
  return (
    <Reveal as="article" id={`price-${id}`} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-ink-900">{offer.name}</h3>
        <span className="shrink-0 rounded-full bg-caution-100 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-caution-500">Proposed</span>
      </div>
      <p className="mt-2 leading-relaxed text-ink-600">{copy.summary}</p>
      <ul className="mt-5 space-y-3 border-t border-line pt-5">
        {offer.tiers.map((t) => (
          <li key={t.label || 'single'} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            {t.label && <span className="text-[15px] text-ink-700">{t.label}</span>}
            <span className={`text-right ${t.label ? '' : 'w-full text-left'}`}>
              <span className="block font-mono text-lg font-medium text-ink-900">
                {tierPrice(t, currency)} <span className="text-sm font-normal text-ink-500">{unitText(offer)}</span>
              </span>
              <span className="block font-mono text-xs text-ink-400">about {tierPrice(t, alt)}</span>
            </span>
          </li>
        ))}
      </ul>
      {offer.minMonths && <p className="mt-3 text-sm text-ink-600">Minimum {offer.minMonths} months.</p>}
      {copy.includes && (
        <ul className="mt-5 space-y-2 border-t border-line pt-5">
          {copy.includes.map((x) => (
            <li key={x} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-700">
              <Check className="mt-1 h-4 w-4 shrink-0 text-signal-500" aria-hidden="true" />{x}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}

/**
 * Pricing grid with the KES/USD toggle. Pass the offer ids from pricing.json.
 * `showCredit` adds the Profit Audit credit rule.
 */
export default function PricingSection({ ids, eyebrow = 'Pricing', index, title, intro, showCredit = false, tone = 'alt', id = 'pricing' }) {
  return (
    <Section tone={tone} id={id}>
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={eyebrow} index={index} title={title} intro={intro} />
          <CurrencyToggle className="self-start sm:self-end" />
        </div>
        <div className={`mt-10 grid gap-5 ${ids.length > 1 ? 'md:grid-cols-2' : 'max-w-xl'}`}>
          {ids.map((i) => <OfferCard key={i} id={i} />)}
        </div>
        {showCredit && (
          <p className="mt-5 flex items-start gap-3 rounded-xl border border-signal-200 bg-signal-100 p-4 text-[15px] leading-relaxed text-ink-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-signal-600" aria-hidden="true" />
            <span><strong>Credit rule.</strong> {pricing.creditRule.text}</span>
          </p>
        )}
        <p className="mt-4 font-mono text-xs text-ink-500">Prices are proposed and may change. We confirm the final price with you before any work starts.</p>
      </Container>
    </Section>
  )
}
