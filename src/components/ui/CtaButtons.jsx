import Button from './Button'
import { ctas, pathCtas } from '../../content/shared'

// The one call to action for a path: Starter Kit, digital check, mini-audit, or "Book a call".
export function PathCtaButton({ path = 'general', location, variant = 'primary', size = 'md', label, className = '' }) {
  const c = pathCtas[path] || pathCtas.general
  return (
    <Button to={c.to} variant={variant} size={size} arrow trackId={c.trackId} trackLocation={location} data-path={path} className={className}>
      {label || c.label}
    </Button>
  )
}

// "Book a call". Pass `path` to carry the visitor's path into the booking page.
export function BookCallButton({ location, path, variant = 'primary', size = 'md', label, className = '' }) {
  const to = path ? `${ctas.primary.to}?path=${path}` : ctas.primary.to
  return (
    <Button to={to} variant={variant} size={size} arrow trackId="book_call" trackLocation={location} className={className}>
      {label || ctas.primary.label}
    </Button>
  )
}

export function MiniAuditButton({ location, variant = 'outline', size = 'md', label, className = '' }) {
  return (
    <Button to={pathCtas.scale.to} variant={variant} size={size} trackId="mini_audit" trackLocation={location} className={className}>
      {label || pathCtas.scale.label}
    </Button>
  )
}
