import PageSeo from '../components/ui/PageSeo'
import { Container, Section } from '../components/ui/Layout'
import PageHero from '../components/sections/PageHero'
import ResultsShowcase from '../components/sections/ResultsShowcase'
import FinalCta from '../components/sections/FinalCta'

// Case studies are managed in src/content/results.js.
// While that list is empty this page honestly says "pilot results coming soon".
export default function Results() {
  return (
    <>
      <PageSeo path="/results" />
      <PageHero
        eyebrow="Results"
        title="Pilot results coming soon."
        body="Every case study will follow the same format: client type, problem, what we did, and the numbers before and after. We publish only with the client's approval."
        location="results_hero"
      />
      <Section>
        <Container>
          <ResultsShowcase location="results_page" />
        </Container>
      </Section>
      <FinalCta path="general" location="results_final" title="Want to be one of our first case studies?" body="We are taking on a small number of pilot clients. Book a call to see if your business is a fit." />
    </>
  )
}
