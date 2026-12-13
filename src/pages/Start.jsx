import PageSeo from '../components/ui/PageSeo'
import { Container, Eyebrow, Placeholder, Section, SectionHeading } from '../components/ui/Layout'
import Reveal from '../components/ui/Reveal'
import { Icon } from '../components/ui/icons'
import StarterKitForm from '../components/forms/StarterKitForm'
import PricingSection from '../components/pricing/PricingSection'
import Faq from '../components/sections/Faq'
import FinalCta from '../components/sections/FinalCta'
import { start } from '../content/start'

export default function Start() {
  const { hero, learn, next, faqs } = start
  return (
    <>
      <PageSeo path="/start" />
      <section className="relative overflow-hidden bg-ink-900 text-paper">
        <div className="grid-faint absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-40 right-[-10%] h-96 w-96 rounded-full bg-signal-500/15 blur-3xl" aria-hidden="true" />
        <Container className="relative grid gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14">
          <div className="max-w-xl animate-rise">
            <Eyebrow dark>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.05] sm:text-6xl">{hero.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-300">{hero.body}</p>
          </div>
          <div id="starter-kit" className="scroll-mt-24 animate-rise [animation-delay:120ms]">
            <StarterKitForm location="start_hero" />
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeading eyebrow={learn.eyebrow} index="01" title={learn.title} />
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {learn.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 80} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal-100 text-signal-600"><Icon name={it.icon} className="h-5 w-5" /></span>
                <h3 className="mt-5 text-xl font-semibold text-ink-900">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{it.body}</p>
              </Reveal>
            ))}
          </div>
          <Placeholder className="mt-6">{learn.placeholder}</Placeholder>
        </Container>
      </Section>

      <PricingSection ids={['startWorkshop', 'starterSetup']} eyebrow={next.eyebrow} index="02" title={next.title} intro={next.intro} id="pricing" />
      <Faq items={faqs} index="03" />
      <FinalCta path="start" location="start_final" />
    </>
  )
}
