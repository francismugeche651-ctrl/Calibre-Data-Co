import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import Home from './pages/Home'

// Pages are loaded on demand so the first visit downloads as little as possible.
const Start = lazy(() => import('./pages/Start'))
const GoDigital = lazy(() => import('./pages/GoDigital'))
const Scale = lazy(() => import('./pages/Scale'))
const Ecommerce = lazy(() => import('./pages/Ecommerce'))
const LeadGeneration = lazy(() => import('./pages/LeadGeneration'))
const HowWeWork = lazy(() => import('./pages/HowWeWork'))
const About = lazy(() => import('./pages/About'))
const Results = lazy(() => import('./pages/Results'))
const FreeTools = lazy(() => import('./pages/FreeTools'))
const FreeMiniAudit = lazy(() => import('./pages/FreeMiniAudit'))
const BookCall = lazy(() => import('./pages/BookCall'))
const Contact = lazy(() => import('./pages/Contact'))
const Insights = lazy(() => import('./pages/Insights'))
const Article = lazy(() => import('./pages/Article'))
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })))
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))
const NotFound = lazy(() => import('./pages/NotFound'))

// Old URLs. On Netlify these are real 301 redirects (netlify.toml); the routes
// below do the same job in `npm run dev` and `npm run preview`.
const redirects = [
  ['ecommerce', '/scale/ecommerce'],
  ['lead-gen', '/scale/lead-generation'],
  ['lead-generation', '/scale/lead-generation'],
  ['book-a-call', '/book'],
]

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="start" element={<Start />} />
          <Route path="go-digital" element={<GoDigital />} />
          <Route path="scale" element={<Scale />} />
          <Route path="scale/ecommerce" element={<Ecommerce />} />
          <Route path="scale/lead-generation" element={<LeadGeneration />} />
          <Route path="how-we-work" element={<HowWeWork />} />
          <Route path="results" element={<Results />} />
          <Route path="free-tools" element={<FreeTools />} />
          <Route path="about" element={<About />} />
          <Route path="free-mini-audit" element={<FreeMiniAudit />} />
          <Route path="book" element={<BookCall />} />
          <Route path="contact" element={<Contact />} />
          <Route path="insights" element={<Insights />} />
          <Route path="insights/:slug" element={<Article />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          {redirects.map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
