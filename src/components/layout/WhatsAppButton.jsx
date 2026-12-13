import { useLocation } from 'react-router-dom'
import { site, whatsappHref } from '../../config/site'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { trackEvent } from '../../lib/analytics'

// Opening message per path, so we know what the visitor wants before we reply.
const messages = {
  start: "Hi Calibre Data Co, I'm starting a business and would like help getting started.",
  go_digital: "Hi Calibre Data Co, I'd like help taking my business online.",
  scale: "Hi Calibre Data Co, I'm running ads and want to know which ones make money.",
}

function hrefFor(pathname) {
  if (!site.contact.whatsappNumber) return ''
  const key = pathname.startsWith('/start') ? 'start' : pathname.startsWith('/go-digital') ? 'go_digital' : /^\/(scale|free-mini-audit)/.test(pathname) ? 'scale' : null
  const text = key ? messages[key] : site.contact.whatsappMessage
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}

// Floating WhatsApp button, rendered on every page by SiteLayout. It needs
// VITE_WHATSAPP_NUMBER; until that is set, a dimmed reminder shows in local
// development and nothing shows in production.
export default function WhatsAppButton() {
  const { pathname } = useLocation()
  const href = whatsappHref ? hrefFor(pathname) : ''
  if (!href) {
    if (!import.meta.env.DEV) return null
    return (
      <div className="fixed right-4 bottom-4 z-30 flex h-12 items-center gap-2 rounded-full border border-dashed border-caution-500 bg-caution-100 px-4 font-mono text-[11px] text-caution-500 shadow-lg" title="Set VITE_WHATSAPP_NUMBER in .env">
        <WhatsAppIcon className="h-4 w-4" /> Set VITE_WHATSAPP_NUMBER
      </div>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { link_location: 'floating_button' })}
      className="fixed right-4 bottom-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_8px_24px_-6px_rgb(13_22_38/0.45)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
