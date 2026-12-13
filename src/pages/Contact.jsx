import { CalendarClock, Mail } from 'lucide-react'
import PageSeo from '../components/ui/PageSeo'
import { Container, Section } from '../components/ui/Layout'
import PageHero from '../components/sections/PageHero'
import Button from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { site, whatsappHref } from '../config/site'
import { trackEvent } from '../lib/analytics'

// Ways to reach us. The call (booking embed) is the page's call to action.
export default function Contact() {
  return (
    <>
      <PageSeo path="/contact" />
      <PageHero
        eyebrow="Contact"
        title="Talk to us."
        body="Message us on WhatsApp, send an email, or book a call. We reply in plain language."
        location="contact_hero"
      />
      <Section>
        <Container narrow>
          <ul className="space-y-4">
            {whatsappHref ? (
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { link_location: 'contact_page' })} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-ink-400">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1f9d55] text-white"><WhatsAppIcon className="h-6 w-6" /></span>
                  <span><span className="block font-semibold text-ink-900">WhatsApp</span><span className="text-ink-600">The fastest way to reach us.</span></span>
                </a>
              </li>
            ) : (
              <li className="rounded-2xl border border-dashed border-caution-500/50 bg-caution-100/60 p-5 font-mono text-xs text-caution-500">[PLACEHOLDER: WhatsApp number. Set VITE_WHATSAPP_NUMBER.]</li>
            )}
            {site.contact.email ? (
              <li>
                <a href={`mailto:${site.contact.email}`} onClick={() => trackEvent('email_click', { link_location: 'contact_page' })} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-ink-400">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-signal-400"><Mail className="h-6 w-6" /></span>
                  <span><span className="block font-semibold text-ink-900">Email</span><span className="text-ink-600">{site.contact.email}</span></span>
                </a>
              </li>
            ) : (
              <li className="rounded-2xl border border-dashed border-caution-500/50 bg-caution-100/60 p-5 font-mono text-xs text-caution-500">[PLACEHOLDER: contact email. Set VITE_CONTACT_EMAIL.]</li>
            )}
            <li className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signal-100 text-signal-600"><CalendarClock className="h-6 w-6" /></span>
              <span className="flex-1"><span className="block font-semibold text-ink-900">Book a call</span><span className="text-ink-600">30 minutes, no obligation.</span></span>
            </li>
          </ul>
          <Button to="/book" size="lg" arrow trackId="book_call" trackLocation="contact_page" className="mt-6 w-full sm:w-auto">Book a call</Button>
          <p className="mt-6 text-sm text-ink-500">Based in Kenya{site.contact.location.startsWith('[') ? '' : `, ${site.contact.location}`}. Serving Kenyan and African businesses first.</p>
        </Container>
      </Section>
    </>
  )
}
