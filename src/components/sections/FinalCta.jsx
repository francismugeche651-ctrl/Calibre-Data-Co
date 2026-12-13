import { Container, Eyebrow, Ruler } from '../ui/Layout'
import { PathCtaButton } from '../ui/CtaButtons'

const defaults = {
  start: {
    title: 'Test your idea before you spend on it.',
    body: 'The free Starter Kit shows you how to test an idea and track your first sales with simple tools.',
  },
  go_digital: {
    title: 'Find out what is working in your business today.',
    body: 'Book a free digital check. We look at how you sell and track now, and tell you the first thing to fix.',
  },
  scale: {
    title: 'Find out which of your numbers you can trust.',
    body: "Request a free mini-audit. We look at how you measure today, where the numbers are likely breaking, and whether we can help. If we can't, we'll say so.",
  },
  general: {
    title: 'Not sure where to begin? Talk to us.',
    body: "Book a 30-minute call. Tell us where your business is today, and we'll point you to the next useful step. If we can't help, we'll say so.",
  },
}

// Every important page ends with this: ONE call to action that matches the page's path.
export default function FinalCta({ path = 'general', location, title, body }) {
  const d = defaults[path] || defaults.general
  return (
    <section className="relative overflow-hidden bg-ink-900 text-paper">
      <div className="grid-faint absolute inset-0" aria-hidden="true" />
      <Container className="relative py-16 sm:py-24">
        <Ruler className="mb-10 text-ink-500" />
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Eyebrow dark>Next step</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-5xl">{title || d.title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">{body || d.body}</p>
          </div>
          <div>
            <PathCtaButton path={path} location={location} size="lg" className="w-full sm:w-auto" />
          </div>
        </div>
      </Container>
    </section>
  )
}
