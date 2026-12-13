import PageSeo from '../components/ui/PageSeo'
import { Container, Eyebrow, Section, SectionHeading } from '../components/ui/Layout'
import Button from '../components/ui/Button'
import PathCards from '../components/sections/PathCards'
import ProcessSteps from '../components/sections/ProcessSteps'
import ResultsShowcase from '../components/sections/ResultsShowcase'
import FounderNote from '../components/sections/FounderNote'
import FinalCta from '../components/sections/FinalCta'
import { paths } from '../content/shared'
import { home } from '../content/home'

export default function Home() {
  const { hero, paths: pathsCopy, process, proof, founder } = home
  return (
    <>
      <PageSeo path="/" />
      {/* 1. Hero: the visitor picks a path on the first screen */}
      <section className="relative overflow-hidden bg-ink-900 text-paper">
        <div className="grid-faint absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-48 right-[-15%] h-[28rem] w-[28rem] rounded-full bg-signal-500/15 blur-3xl" aria-hidden="true" />
        <Container className="relative py-10 sm:py-24">
          <div className="max-w-3xl animate-rise">
            <Eyebrow dark>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-4 text-[2rem] leading-[1.06] font-semibold sm:mt-5 sm:text-6xl">{hero.title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-300 sm:mt-6 sm:text-xl">{hero.body}</p>
            <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-3">
              {paths.map((p, i) => (
                <Button key={p.key} to={p.to} size="lg" arrow variant={i === 0 ? 'primary' : 'light'} trackId={`hero_path_${p.key}`} trackLocation="home_hero" className="w-full">
                  {p.audience}
                </Button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Path cards */}
      <Section>
        <Container>
          <SectionHeading eyebrow={pathsCopy.eyebrow} index="01" title={pathsCopy.title} />
          <div className="mt-10"><PathCards location="home_paths" /></div>
        </Container>
      </Section>

      {/* 3. How we work */}
      <Section tone="alt">
        <Container>
          <SectionHeading eyebrow={process.eyebrow} index="02" title={process.title} intro={process.intro} />
          <div className="mt-12"><ProcessSteps /></div>
        </Container>
      </Section>

      {/* 4. Proof (placeholder until real results exist) */}
      <Section>
        <Container>
          <SectionHeading eyebrow={proof.eyebrow} index="03" title={proof.title} />
          <div className="mt-10"><ResultsShowcase location="home_proof" limit={2} /></div>
        </Container>
      </Section>

      {/* 5. Founder note */}
      <Section tone="alt">
        <Container><FounderNote eyebrow={founder.eyebrow} quote={founder.quote} /></Container>
      </Section>

      {/* 6. Final call to action */}
      <FinalCta path="general" location="home_final" />
    </>
  )
}
