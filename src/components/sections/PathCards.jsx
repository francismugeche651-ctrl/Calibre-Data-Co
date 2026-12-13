import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { paths } from '../../content/shared'
import { PathCtaButton } from '../ui/CtaButtons'
import { Icon } from '../ui/icons'
import Reveal from '../ui/Reveal'

// The three path cards: Start, Go Digital, Scale.
export default function PathCards({ location }) {
  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-5">
      {paths.map((p, i) => (
        <Reveal key={p.key} delay={i * 80} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal-100 text-signal-600">
              <Icon name={p.icon} className="h-5 w-5" />
            </span>
            <span className="font-mono text-xs text-ink-400">0{i + 1}</span>
          </div>
          <h3 className="mt-5 text-2xl font-semibold text-ink-900">{p.name}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-ink-600">{p.card}</p>
          <PathCtaButton path={p.key} location={`${location}_${p.key}`} variant="dark" className="mt-6 w-full" />
          <Link to={p.to} className="mt-3 inline-flex h-10 items-center justify-center gap-1.5 text-sm font-medium text-signal-600 hover:text-signal-700">
            See the {p.name} path <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
