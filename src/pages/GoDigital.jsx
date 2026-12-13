import PageSeo from '../components/ui/PageSeo'
import { Container, Section, SectionHeading } from '../components/ui/Layout'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/sections/PageHero'
import Symptoms from '../components/sections/Symptoms'
import Faq from '../components/sections/Faq'
import FinalCta from '../components/sections/FinalCta'
import PricingSection from '../components/pricing/PricingSection'
import { goDigital } from '../content/goDigital'

export default function GoDigital() {
  const { hero, symptoms, check, foundations, faqs } = goDigital
  return (
    <>
      <PageSeo path="/go-digital" />
      <PageHero {...hero} location="go_digital_hero" cta="go_digital" />
      <Symptoms {...symptoms} index="01" />
      <Section tone="alt">
        <Container>
          <SectionHeading eyebrow={check.eyebrow} index="02" title={check.title} />
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {check.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 80} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                <span className="font-mono text-xs text-signal-600">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{it.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>
      <PricingSection ids={['digitalFoundations']} eyebrow={foundations.eyebrow} index="03" title={foundations.title} intro={foundations.intro} tone="paper" />
      <Faq items={faqs} index="04" />
      <FinalCta path="go_digital" location="go_digital_final" />
    </>
  )
}
