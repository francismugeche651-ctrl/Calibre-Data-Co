import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageSeo from '../components/ui/PageSeo'
import { Container, Section, SectionHeading } from '../components/ui/Layout'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/sections/PageHero'
import AgencyNote from '../components/sections/AgencyNote'
import FinalCta from '../components/sections/FinalCta'
import PricingSection from '../components/pricing/PricingSection'
import { trackEvent } from '../lib/analytics'
import { scale } from '../content/scale'

// Hub with two tabs. The tab is kept in ?tab= so it can be linked to.
function Tabs() {
  const [params, setParams] = useSearchParams()
  const initial = scale.tabs.find((t) => t.key === params.get('tab')) ? params.get('tab') : 'ecommerce'
  const [active, setActive] = useState(initial)
  const tab = scale.tabs.find((t) => t.key === active)

  const select = (key) => {
    setActive(key)
    setParams({ tab: key }, { replace: true })
    trackEvent('scale_tab', { tab: key })
  }
  const onKey = (e) => {
    const i = scale.tabs.findIndex((t) => t.key === active)
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = scale.tabs[(i + (e.key === 'ArrowRight' ? 1 : scale.tabs.length - 1)) % scale.tabs.length]
      select(next.key)
      document.getElementById(`tab-${next.key}`)?.focus()
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Business type" onKeyDown={onKey} className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-white p-1">
        {scale.tabs.map((t) => (
          <button
            key={t.key}
            id={`tab-${t.key}`}
            role="tab"
            type="button"
            aria-selected={active === t.key}
            aria-controls={`panel-${t.key}`}
            tabIndex={active === t.key ? 0 : -1}
            onClick={() => select(t.key)}
            className={`h-12 rounded-lg px-3 text-[15px] font-medium transition-colors ${active === t.key ? 'bg-ink-900 text-paper' : 'text-ink-600 hover:text-ink-900'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab.key}`} aria-labelledby={`tab-${tab.key}`} className="mt-5 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h3 className="text-2xl font-semibold text-ink-900">{tab.heading}</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-600">{tab.body}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-700">
          {tab.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <Link
          to={tab.to}
          onClick={() => trackEvent('cta_click', { cta_id: `scale_tab_${tab.key}`, cta_location: 'scale_hub', cta_destination: tab.to })}
          className="mt-6 inline-flex h-11 items-center gap-1.5 font-medium text-signal-600 hover:text-signal-700"
        >
          {tab.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export default function Scale() {
  const { hero, steps, pricing } = scale
  return (
    <>
      <PageSeo path="/scale" />
      <PageHero {...hero} location="scale_hero" cta="scale" />
      <Section>
        <Container>
          <SectionHeading eyebrow="Pick your business" index="01" title="Two ways to sell, one question: what pays?" />
          <div className="mt-8"><Tabs /></div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHeading eyebrow={steps.eyebrow} index="02" title={steps.title} />
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {steps.items.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                <span className="font-mono text-xs text-signal-600">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-5"><AgencyNote /></div>
        </Container>
      </Section>
      <PricingSection
        ids={['profitAudit', 'trackingSetup', 'scaleSprint', 'oversightRetainer']}
        eyebrow={pricing.eyebrow} index="03" title={pricing.title} intro={pricing.intro} showCredit tone="paper"
      />
      <FinalCta path="scale" location="scale_final" />
    </>
  )
}
