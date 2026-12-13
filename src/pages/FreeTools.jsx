import PageSeo from '../components/ui/PageSeo'
import { Container, Section, SectionHeading } from '../components/ui/Layout'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/sections/PageHero'
import FinalCta from '../components/sections/FinalCta'
import Button from '../components/ui/Button'
import BreakEvenCalculator from '../components/forms/BreakEvenCalculator'
import { Icon } from '../components/ui/icons'
import { pathCtas } from '../content/shared'

const tools = [
  { key: 'start', icon: 'sprout', path: 'Start', title: 'Starter Kit', body: 'Test your idea and track your first sales with simple tools.' },
  { key: 'go_digital', icon: 'smartphone', path: 'Go Digital', title: 'Digital check', body: 'A free call about how you sell today and the first thing to fix.' },
  { key: 'scale', icon: 'trending-up', path: 'Scale', title: 'Mini-audit', body: 'A free review of your ad numbers and tracking.' },
]

export default function FreeTools() {
  return (
    <>
      <PageSeo path="/free-tools" />
      <PageHero
        eyebrow="Free tools"
        title="Free tools to help you decide with numbers."
        body="Start with a free resource for your stage. Use the calculator any time."
        location="free_tools_hero"
      />
      <Section>
        <Container>
          <SectionHeading eyebrow="Free for every stage" index="01" title="Pick the one that fits where you are." />
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {tools.map((t, i) => (
              <Reveal key={t.key} delay={i * 70} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal-100 text-signal-600"><Icon name={t.icon} className="h-5 w-5" /></span>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-signal-600">{t.path}</p>
                <h3 className="mt-1 text-xl font-semibold text-ink-900">{t.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink-600">{t.body}</p>
                <Button to={pathCtas[t.key].to} variant="dark" arrow trackId={pathCtas[t.key].trackId} trackLocation="free_tools" className="mt-6 w-full">{pathCtas[t.key].label}</Button>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container narrow>
          <SectionHeading eyebrow="Calculator" index="02" title="What must your ads earn to break even?" intro="Enter what you charge and what it costs you. The result is the lowest ROAS that does not lose you money." />
          <div className="mt-8"><BreakEvenCalculator /></div>
        </Container>
      </Section>
      <FinalCta path="general" location="free_tools_final" title="Want help reading your numbers?" body="Book a call. Tell us where your business is and we'll point you to the next useful step." />
    </>
  )
}
