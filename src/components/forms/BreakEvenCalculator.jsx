import { useRef, useState } from 'react'
import { Field, inputProps } from './Field'
import { trackEvent } from '../../lib/analytics'

/**
 * Break-even ROAS calculator.
 * ROAS (return on ad spend) = sales made from ads ÷ money spent on ads.
 * Break-even ROAS = price ÷ (price − costs). Below it, the ads lose money.
 * Works in any currency: enter all amounts in the same one.
 */
export default function BreakEvenCalculator() {
  const [price, setPrice] = useState('')
  const [cost, setCost] = useState('')
  const used = useRef(false)

  const p = parseFloat(price)
  const c = parseFloat(cost)
  const valid = p > 0 && c >= 0
  const profit = valid ? p - c : 0
  const ok = valid && profit > 0
  const be = ok ? p / profit : null
  const fmt = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n)

  const onChange = (set) => (e) => {
    set(e.target.value)
    if (!used.current) { used.current = true; trackEvent('tool_used', { tool: 'breakeven_roas', path: 'scale' }) }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="be_price" label="Selling price of one sale" hint="e.g. 3,000">
          <input {...inputProps('be_price')} type="number" min="0" inputMode="decimal" value={price} onChange={onChange(setPrice)} />
        </Field>
        <Field id="be_cost" label="Your costs for that sale" hint="product, delivery, fees">
          <input {...inputProps('be_cost')} type="number" min="0" inputMode="decimal" value={cost} onChange={onChange(setCost)} />
        </Field>
      </div>
      <div className="mt-6 rounded-xl bg-paper p-5" aria-live="polite">
        {ok ? (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">Your break-even ROAS</p>
            <p className="mt-1 font-mono text-4xl font-medium text-signal-600">{fmt(be)}x</p>
            <p className="mt-3 leading-relaxed text-ink-700">
              Your ads must bring back at least <strong>{fmt(be)}</strong> in sales for every <strong>1</strong> you spend on them, just to break even.
              You keep <strong>{fmt(profit)}</strong> from each sale before ad costs, so that is the most you can pay in ads to win one sale.
            </p>
          </>
        ) : (
          <p className="text-ink-600">
            {valid ? 'Your costs are as high as your price, so no amount of ad spend can break even. Check your numbers.' : 'Enter a price and your costs to see the number your ads must beat.'}
          </p>
        )}
      </div>
      <p className="mt-4 text-sm text-ink-500">ROAS means return on ad spend: the sales your ads bring in, divided by what you spent on them. Use the same currency for both amounts.</p>
    </div>
  )
}
