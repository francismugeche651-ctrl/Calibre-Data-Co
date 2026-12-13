import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { readJSON, writeJSON } from '../../lib/storage'
import { trackEvent } from '../../lib/analytics'

const KEY = 'cdc_currency'
const Ctx = createContext({ currency: 'KES', setCurrency: () => {} })

// KES first (Kenya and Africa first); the choice is remembered on this device.
export function CurrencyProvider({ children }) {
  const [currency, setState] = useState(() => (readJSON(KEY) === 'USD' ? 'USD' : 'KES'))
  const setCurrency = useCallback((c) => {
    setState(c)
    writeJSON(KEY, c)
    trackEvent('currency_toggle', { currency: c })
  }, [])
  const value = useMemo(() => ({ currency, setCurrency }), [currency, setCurrency])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCurrency = () => useContext(Ctx)
