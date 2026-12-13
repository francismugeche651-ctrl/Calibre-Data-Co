import { useMemo } from 'react'
import { getAttribution } from '../../lib/attribution'

/** Values for the hidden fields every form carries. */
export function hiddenValues(path) {
  const a = getAttribution()
  return {
    path,
    utm_source: a.utm_source,
    utm_medium: a.utm_medium,
    utm_campaign: a.utm_campaign,
  }
}

/**
 * Hidden path + UTM inputs. The UTMs were saved from the URL when the visitor
 * landed (src/lib/attribution.js), so they survive navigation between pages.
 */
export default function HiddenFields({ path }) {
  const v = useMemo(() => hiddenValues(path), [path])
  return (
    <>
      {Object.entries(v).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} readOnly />
      ))}
    </>
  )
}
