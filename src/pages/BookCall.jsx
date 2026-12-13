import { useEffect, useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import PageSeo from '../components/ui/PageSeo'
import { Container, Eyebrow } from '../components/ui/Layout'
import SchedulerEmbed from '../components/forms/SchedulerEmbed'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { site, whatsappHref } from '../config/site'
import { trackEvent } from '../lib/analytics'
import { getStoredPath, isPath, pathLabels, rememberPath } from '../lib/path'

const copy = {
  start: {
    title: 'A 30-minute call to plan your first steps.',
    covers: [
      'Your idea or early business, and who it is for',
      'The simplest way to test it before you spend money',
      'How to track your first sales',
      'Whether the Start Workshop or Starter Setup would help',
    ],
  },
  go_digital: {
    title: 'A free digital check: see what works in your business today.',
    covers: [
      'How you sell today: WhatsApp, Instagram, a shop or a website',
      'What you can already see about your sales, and what you cannot',
      'The first thing to fix or set up',
      'Whether the Digital Foundations Package would help',
    ],
  },
  scale: {
    title: '30 minutes to find out what your numbers are really telling you.',
    covers: [
      'How you measure ad performance today, and which numbers you trust',
      'Where your tracking or attribution is most likely breaking',
      'What a fix would involve, and roughly what it would cost',
      'An honest answer on whether we are the right fit',
    ],
  },
}

// These questions should also be added to your Calendly / Cal.com event
// (Event settings → Booking questions) so answers arrive with each booking.
const questions = [
  'What does your business sell, and what is your website or Instagram page?',
  'Which stage are you at: starting out, going digital, or scaling?',
  "What's the one thing you most want help with?",
]

function PathPicker({ value, onChange }) {
  return (
    <div role="group" aria-label="Which path fits you?" className="mt-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">Which path fits you?</p>
      <div className="mt-2 grid grid-cols-3 gap-2 sm:inline-grid">
        {Object.entries(pathLabels).map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={value === k}
            onClick={() => onChange(k)}
            className={`h-11 rounded-lg border px-3 text-sm font-medium transition-colors sm:px-5 ${value === k ? 'border-signal-400 bg-signal-600 text-white' : 'border-white/25 text-paper hover:border-white/60'}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function BookCall() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') === 'digital_check' ? 'digital_check' : 'call'
  const fromUrl = params.get('path')
  // URL first, then the last path visited, then "scale" (the picker lets the visitor correct it).
  const [path, setPath] = useState(isPath(fromUrl) ? fromUrl : getStoredPath() || (type === 'digital_check' ? 'go_digital' : 'scale'))
  const effectiveType = type === 'digital_check' && path === 'go_digital' ? 'digital_check' : 'call'

  useEffect(() => { rememberPath(path) }, [path])

  const choose = (p) => {
    setPath(p)
    const next = new URLSearchParams(params)
    next.set('path', p)
    if (p !== 'go_digital') next.delete('type')
    setParams(next, { replace: true })
    trackEvent('path_selected', { path: p, location: 'book_page' })
  }

  const c = copy[path]
  return (
    <>
      <PageSeo path="/book" />
      <section className="relative overflow-hidden bg-ink-900 text-paper">
        <div className="grid-faint absolute inset-0" aria-hidden="true" />
        <Container className="relative py-12 sm:py-20">
          <div className="max-w-2xl animate-rise">
            <Eyebrow dark>{effectiveType === 'digital_check' ? 'Free digital check' : 'Book a call'}</Eyebrow>
            <h1 className="mt-5 text-[2.1rem] leading-[1.05] font-semibold sm:text-6xl">{c.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-300">Pick a time that suits you. No pitch deck, no pressure, just a practical conversation.</p>
            <PathPicker value={path} onChange={choose} />
            {/* Hidden field: the path travels with the booking (also sent to the scheduler and to analytics). */}
            <input type="hidden" name="path" value={path} readOnly />
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <aside className="order-2 space-y-8 lg:order-1">
            <div>
              <h2 className="text-xl font-semibold text-ink-900">What we&rsquo;ll cover</h2>
              <ul className="mt-4 space-y-3">
                {c.covers.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-signal-500" aria-hidden="true" />{t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink-900">Be ready to answer</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-700">
                {questions.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-line p-6 text-[15px] text-ink-600 sm:p-7">
              <p className="font-medium text-ink-900">Prefer another way?</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {whatsappHref && (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { link_location: 'book_page' })} className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1f9d55] px-4 text-sm font-medium text-white hover:bg-[#1a8a4a]">
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                  </a>
                )}
                {site.contact.email && (
                  <a href={`mailto:${site.contact.email}`} onClick={() => trackEvent('email_click', { link_location: 'book_page' })} className="inline-flex h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-ink-900 hover:border-ink-400">
                    <Mail className="h-4 w-4" /> Email
                  </a>
                )}
                <Link to="/contact" className="inline-flex h-11 items-center rounded-lg border border-line px-4 text-sm font-medium text-ink-900 hover:border-ink-400">Contact page</Link>
              </div>
            </div>
          </aside>
          <div className="order-1 lg:order-2">
            <SchedulerEmbed key={`${path}-${effectiveType}`} path={path} type={effectiveType} />
          </div>
        </div>
      </Container>
    </>
  )
}
