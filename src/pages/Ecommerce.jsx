import PageSeo from '../components/ui/PageSeo'
import { Container, Section, SectionHeading } from '../components/ui/Layout'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/sections/PageHero'
import Symptoms from '../components/sections/Symptoms'
import OfferCards from '../components/sections/OfferCards'
import Faq from '../components/sections/Faq'
import ResultsShowcase from '../components/sections/ResultsShowcase'
import AgencyNote from '../components/sections/AgencyNote'
import FinalCta from '../components/sections/FinalCta'
import ReconciliationVisual from '../components/diagrams/ReconciliationVisual'
import { ecommerce } from '../content/ecommerce'
import { pricing } from '../lib/pricing'
import CurrencyToggle from '../components/pricing/CurrencyToggle'

export default function Ecommerce() {
  const { hero, symptoms, offers, metrics, faqs } = ecommerce
  return (
    <>
      <PageSeo path="/scale/ecommerce" />
      <PageHero {...hero} location="ecom_hero" cta="scale" aside={<ReconciliationVisual />} />

      <Symptoms {...symptoms} index="01" />

      <Section tone="alt" id="services">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={offers.eyebrow} index="02" title={offers.title} intro="Check first, then build the foundation, then scale. Prices are proposed and shown in your choice of currency." />
            <CurrencyToggle className="self-start sm:self-end" />
          </div>
          <p className="mt-4 rounded-xl border border-signal-200 bg-signal-100 p-4 text-[15px] leading-relaxed text-ink-800"><strong>Credit rule.</strong> {pricing.creditRule.text}</p>
          <div className="mt-12"><OfferCards offers={offers.items} location="ecom_offer" /></div>
          <div className="mt-5"><AgencyNote /></div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionHeading eyebrow={metrics.eyebrow} index="03" title={metrics.title} dark />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.items.map((m, i) => (
              <Reveal key={m.name} delay={i * 70} className="bg-ink-900 p-7">
                <p className="font-mono text-3xl font-medium text-signal-400">{m.name}</p>
                <p className="mt-4 font-semibold text-paper">{m.full}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-300">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Example result" index="04" title="What a result looks like" intro="Every e-commerce case study shows the gap we found, what we fixed, and the metrics before and after." />
          <div className="mt-10"><ResultsShowcase segment="ecommerce" limit={2} location="ecom_result" /></div>
        </Container>
      </Section>

      <Faq items={faqs} index="05" />
      <FinalCta path="scale" location="ecom_final" title="Know which ads actually make your store money." />
    </>
  )
}
