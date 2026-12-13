import { useRef, useState } from 'react'
import { CircleCheck, Download, LoaderCircle, Lock } from 'lucide-react'
import { Field, inputProps } from './Field'
import HiddenFields, { hiddenValues } from './HiddenFields'
import Button from '../ui/Button'
import { businessStages } from '../../content/forms'
import { getAttribution } from '../../lib/attribution'
import { trackConversion, trackEvent } from '../../lib/analytics'
import { submitForm } from '../../lib/forms'
import { uid } from '../../lib/storage'
import { site, whatsappHref } from '../../config/site'

const PATH = 'start'
const empty = { name: '', email: '', business_stage: '', whatsapp: '', whatsapp_consent: false }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.business_stage) e.business_stage = 'Please choose your stage.'
  const digits = v.whatsapp.replace(/\D/g, '')
  if (v.whatsapp.trim() && (digits.length < 9 || digits.length > 15)) e.whatsapp = 'Please enter a full number, e.g. 0712 345 678.'
  else if (digits && !v.whatsapp_consent) e.whatsapp_consent = 'Tick the box to allow WhatsApp messages, or clear the number.'
  return e
}

// Free Starter Kit sign-up. Conversion event: start_kit_signup (path: start).
export default function StarterKitForm({ location = 'start_page' }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const started = useRef(false)
  const formRef = useRef(null)

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }
  const onFocus = () => {
    if (!started.current) { started.current = true; trackEvent('form_start', { form_id: 'starter_kit', path: PATH }) }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(empty).find((k) => errs[k])
      formRef.current?.elements?.namedItem(first)?.focus()
      return
    }
    if (formRef.current?.elements?.namedItem('bot-field')?.value) { setStatus('success'); return } // bot: send nothing
    setStatus('submitting')
    const submissionId = uid()
    const hasConsent = !!(values.whatsapp.trim() && values.whatsapp_consent)
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      business_stage: values.business_stage,
      // The number is only kept when the visitor agreed to WhatsApp contact.
      whatsapp: hasConsent ? values.whatsapp.trim() : '',
      whatsapp_consent: hasConsent ? 'yes' : 'no',
      ...getAttribution(),
      ...hiddenValues(PATH),
      page_path: window.location.pathname,
      submission_id: submissionId,
    }
    try {
      await submitForm('starter-kit', payload)
      trackConversion('start_kit_signup', submissionId, {
        path: PATH,
        form_id: 'starter_kit',
        business_stage: values.business_stage,
        whatsapp_consent: payload.whatsapp_consent,
      })
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-signal-200 bg-white p-6 text-ink-900 sm:p-8" role="status">
        <CircleCheck className="h-10 w-10 text-signal-500" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold">You&rsquo;re in. Thank you.</h2>
        {site.starterKit.url ? (
          <>
            <p className="mt-2 leading-relaxed text-ink-600">Your Starter Kit is ready. We&rsquo;ve also sent the link to <strong className="text-ink-900">{values.email}</strong>.</p>
            <Button href={site.starterKit.url} size="lg" icon={Download} trackId="starter_kit_download" trackLocation={location} className="mt-6">Download the Starter Kit</Button>
          </>
        ) : (
          <p className="mt-2 leading-relaxed text-ink-600">We&rsquo;ll email your Starter Kit to <strong className="text-ink-900">{values.email}</strong>. If it doesn&rsquo;t arrive in a few minutes, check your spam folder.</p>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={onFocus} noValidate name="starter-kit" className="rounded-2xl border border-line bg-white p-6 text-ink-900 sm:p-8">
      <p className="hidden" aria-hidden="true"><label>Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <HiddenFields path={PATH} />
      <h2 className="text-2xl font-semibold">Get the free Starter Kit</h2>
      <p className="mt-1.5 text-[15px] text-ink-600">Three quick questions. It is free.</p>
      <div className="mt-6 grid gap-5">
        <Field id="sk_name" label="Name" required error={errors.name}>
          <input {...inputProps('name', errors.name)} id="sk_name" value={values.name} onChange={onChange} autoComplete="name" />
        </Field>
        <Field id="sk_email" label="Email" required error={errors.email}>
          <input {...inputProps('email', errors.email)} id="sk_email" type="email" inputMode="email" value={values.email} onChange={onChange} autoComplete="email" />
        </Field>
        <Field id="sk_stage" label="Where is your business?" required error={errors.business_stage}>
          <select {...inputProps('business_stage', errors.business_stage)} id="sk_stage" value={values.business_stage} onChange={onChange}>
            <option value="" disabled>Select…</option>
            {businessStages.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field id="sk_whatsapp" label="WhatsApp number" hint="Optional" error={errors.whatsapp}>
          <input {...inputProps('whatsapp', errors.whatsapp)} id="sk_whatsapp" type="tel" inputMode="tel" value={values.whatsapp} onChange={onChange} autoComplete="tel" placeholder="0712 345 678" />
        </Field>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-ink-700">
            <input type="checkbox" name="whatsapp_consent" checked={values.whatsapp_consent} onChange={onChange} className="mt-1 h-5 w-5 shrink-0 accent-signal-600" />
            <span>It&rsquo;s OK to contact me on WhatsApp about the Starter Kit and my business.</span>
          </label>
          {errors.whatsapp_consent && <p className="mt-1.5 text-sm text-red-700">{errors.whatsapp_consent}</p>}
        </div>
      </div>
      {status === 'error' && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          Sorry, something went wrong. Please try again
          {whatsappHref && <>, or message us on <a className="underline" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}.
        </div>
      )}
      <Button type="submit" size="lg" disabled={status === 'submitting'} className="mt-6 w-full">
        {status === 'submitting' ? (<><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>) : 'Send me the Starter Kit'}
      </Button>
      <p className="mt-4 flex items-center gap-2 text-xs text-ink-500"><Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> We only use your details to send the kit and reply. No spam.</p>
    </form>
  )
}
