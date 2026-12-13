/**
 * VISITOR PATH
 * -------------------------------------------------------------------------
 * The site has three paths: start, go_digital, scale. Every tracked action
 * carries the path it belongs to (the GA4 "path" parameter).
 *
 * Resolution order: the page the visitor is on (/start, /go-digital, /scale…),
 * then ?path=… in the URL, then the last path they visited this session,
 * then "general" (only for pages that belong to no path, such as the home page).
 */
import { readJSON, writeJSON } from './storage'

export const PATHS = ['start', 'go_digital', 'scale']
const KEY = 'cdc_path'

export const pathLabels = { start: 'Start', go_digital: 'Go Digital', scale: 'Scale' }
export const pathRoutes = { start: '/start', go_digital: '/go-digital', scale: '/scale' }

export function isPath(v) {
  return PATHS.includes(v)
}

export function pathFromPathname(pathname = '') {
  if (pathname.startsWith('/start')) return 'start'
  if (pathname.startsWith('/go-digital')) return 'go_digital'
  if (pathname.startsWith('/scale') || pathname.startsWith('/free-mini-audit')) return 'scale'
  return null
}

export function pathFromSearch(search = '') {
  const v = new URLSearchParams(search).get('path')
  return isPath(v) ? v : null
}

export function rememberPath(p) {
  if (isPath(p)) writeJSON(KEY, p, 'session')
}

export function getStoredPath() {
  const v = readJSON(KEY, 'session')
  return isPath(v) ? v : null
}

/** The path for whatever the visitor is doing right now. */
export function getCurrentPath() {
  if (typeof window === 'undefined') return 'general'
  return pathFromPathname(window.location.pathname) || pathFromSearch(window.location.search) || getStoredPath() || 'general'
}

/**
 * Path for a conversion. GA4 conversions must be start, go_digital or scale,
 * so when nothing is known we fall back to `fallback` (the form's own path).
 */
export function getConversionPath(fallback = 'scale') {
  const p = getCurrentPath()
  return isPath(p) ? p : fallback
}
