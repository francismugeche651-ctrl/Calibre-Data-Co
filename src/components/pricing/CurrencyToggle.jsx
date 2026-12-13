import { useCurrency } from './CurrencyContext'
import { currencies } from '../../lib/pricing'

// KES / USD switch. State is shared, so every pricing section on the site follows it.
export default function CurrencyToggle({ className = '' }) {
  const { currency, setCurrency } = useCurrency()
  return (
    <div role="group" aria-label="Show prices in" className={`inline-flex rounded-lg border border-ink-900/15 bg-white p-1 ${className}`}>
      {currencies.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={currency === c}
          onClick={() => setCurrency(c)}
          className={`h-10 min-w-16 rounded-md px-4 text-sm font-medium transition-colors ${currency === c ? 'bg-ink-900 text-paper' : 'text-ink-600 hover:text-ink-900'}`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}
