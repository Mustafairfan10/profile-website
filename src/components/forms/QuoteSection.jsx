import { useRef, useState } from 'react'
import { Field, FileField, NameField, Honeypot, PhoneField, QUANTITY_PATTERN, ThankYou } from './Fields'
import Icon from '../ui/Icon'
import Sketch from '../ui/Sketch'
import { Logo } from '../brand/Brand'
import { Reveal, Section } from '../ui/UI'
import { DIVISIONS, divisionById } from '../../data/divisions'
import { CONTACT, HEARD_FROM } from '../../data/site'
import { mailLink } from '../../lib/contact'
import { isBot, leadErrorText, submitLead } from '../../lib/leads'

/**
 * The quote request, set as a letter on the studio's letterhead: a three-step
 * form (division, requirement, details) beside "What happens next". One
 * section, used as it is on the Contact page and on Our work.
 */

const STEPS = ['Choose a division', 'Your requirement', 'Your details']

function QuoteForm() {
  const [step, setStep] = useState(0)
  const [divisions, setDivisions] = useState([])
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
  // The latest deadline the form accepts: three years ahead (lib/leads.js checks the same).
  const [latest] = useState(() => new Date(Date.now() + 3 * 365 * 864e5).toISOString().slice(0, 10))
  const formRef = useRef(null)
  const panelRef = useRef(null)

  const primary = divisionById(divisions[0])

  const go = (n) => {
    setError('')
    setStep(n)
    requestAnimationFrame(() => panelRef.current?.querySelector('input, select, textarea, button')?.focus({ preventScroll: true }))
  }

  const next = () => {
    if (step === 0 && divisions.length === 0) return setError('Choose at least one division to continue.')
    if (step === 1 && !validStep(1)) return
    go(step + 1)
  }

  // The form uses noValidate so hidden steps never block submission; each step is checked here.
  const validStep = (n) => {
    const fields = [...formRef.current.querySelectorAll(`[data-step="${n}"] :is(input, select, textarea)`)]
    // checkValidity on each, so every field that is wrong shows its message (Fields.jsx).
    const bad = fields.filter((f) => !f.checkValidity())
    bad[0]?.focus()
    return !bad.length
  }

  const toggle = (id) => setDivisions((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!validStep(2)) return
    const data = new FormData(e.currentTarget)
    if (isBot(data)) return // spam traps: drop quietly
    setError('')
    setState('sending')
    try {
      await submitLead({
        sourceType: 'form',
        divisions,
        product: data.get('product') || null,
        name: data.get('name'),
        phone: data.get('phone'),
        email: data.get('email'),
        company: data.get('company'),
        heardFrom: data.get('heard'),
        details: { quantity: data.get('quantity'), deadline: data.get('deadline') },
        message: [data.get('quantity') && `Quantity: ${data.get('quantity')}`, data.get('deadline') && `Deadline: ${data.get('deadline')}`, data.get('details')]
          .filter(Boolean)
          .join('\n'),
        file: data.get('file')?.size ? data.get('file') : null,
      })
      setState('done')
    } catch (err) {
      setError(leadErrorText(err))
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="quote-form">
        <ThankYou />
      </div>
    )
  }

  return (
    <form ref={formRef} className="quote-form form" onSubmit={onSubmit} noValidate>
      <ol className="stepper" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className={`${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`} aria-current={i === step ? 'step' : undefined}>
            <span className="stepper__n">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
            <span className="stepper__label">{s}</span>
          </li>
        ))}
      </ol>

      <div ref={panelRef} className="quote-form__panels">
        {/* Step 1 */}
        <fieldset className={`quote-step ${step === 0 ? 'is-active' : ''}`} hidden={step !== 0}>
          <legend className="quote-step__title">Which division do you need?</legend>
          <div className="div-picker">
            {DIVISIONS.map((d) => {
              const on = divisions.includes(d.id)
              return (
                <button type="button" key={d.id} className={`div-pick ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(d.id)}>
                  <span className="div-pick__icon" aria-hidden="true"><Sketch name={d.icon} size={30} /></span>
                  <span className="div-pick__name">{d.name}</span>
                  <span className="div-pick__tick" aria-hidden="true"><Icon name="check" size={14} /></span>
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* Step 2 */}
        <fieldset className={`quote-step ${step === 1 ? 'is-active' : ''}`} hidden={step !== 1} data-step="1">
          <legend className="quote-step__title">Tell us what you need</legend>
          <div className="form__row">
            <div className="field field--float">
              <label htmlFor="q-product">{primary?.id === 'print' ? 'Product' : 'Service'}</label>
              <select id="q-product" name="product" defaultValue="">
                <option value="">Select one (optional)</option>
                {divisions.map(divisionById).map((d) => (
                  <optgroup key={d.id} label={d.name}>
                    {d.offers.map((o) => (
                      <option key={o.name} value={o.name}>{o.name}</option>
                    ))}
                  </optgroup>
                ))}
                <option value="Something else">Something else</option>
              </select>
            </div>
            <Field label="Quantity" name="quantity" inputMode="numeric" placeholder="e.g. 500" maxLength={24} pattern={QUANTITY_PATTERN} title="A number, e.g. 500" />
          </div>
          <div className="form__row">
            <Field label="Deadline" name="deadline" type="date" min={today} max={latest} />
            <FileField />
          </div>
          <Field label="Anything else?" name="details" as="textarea" rows={4} placeholder="Size, paper, finish, budget…" maxLength={2000} />
        </fieldset>

        {/* Step 3 */}
        <fieldset className={`quote-step ${step === 2 ? 'is-active' : ''}`} hidden={step !== 2} data-step="2">
          <legend className="quote-step__title">How can we reach you?</legend>
          <div className="form__row">
            <NameField label="Full name" />
            <PhoneField />
          </div>
          <div className="form__row">
            <Field label="Email" name="email" type="email" autoComplete="email" maxLength={120} />
            <Field label="Company" name="company" autoComplete="organization" maxLength={120} />
          </div>
          <div className="field field--float">
            <label htmlFor="q-heard">How did you hear about us?</label>
            <select id="q-heard" name="heard" defaultValue="">
              <option value="">Select one (optional)</option>
              {HEARD_FROM.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </div>
          <Honeypot />
        </fieldset>
      </div>

      {(error || state === 'error') && (
        <p className="form__error" role="alert">{error || 'Something went wrong. Please try again, or reach us on WhatsApp.'}</p>
      )}

      <div className="quote-form__nav">
        {step > 0 ? (
          <button type="button" className="btn btn--text" onClick={() => go(step - 1)}>
            <span className="btn__label">Back</span>
          </button>
        ) : (
          <span className="quote-form__hint">Pick one or more, then continue.</span>
        )}
        {step < 2 ? (
          <button type="button" className="btn btn--primary" onClick={next}>
            <span className="btn__label">Continue</span>
            <Icon name="arrow" size={16} className="btn__icon" />
          </button>
        ) : (
          <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
            <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Send my request'}</span>
          </button>
        )}
      </div>
    </form>
  )
}

const NEXT = [
  'We read your request and call you back within one working day.',
  'The right division advises on options, timing and budget, and sends a quote.',
  'Work begins once you approve; one person keeps you posted to delivery.',
]

export default function QuoteSection() {
  return (
    <Section tone="navy" className="ct-letter" id="enquire">
      <div className="ct-letter__grid">
        <Reveal as="article" className="letter">
          <header className="letter__head">
            <Logo className="letter__logo" />
            <h2 className="letter__title">Request a quote</h2>
          </header>
          <QuoteForm />
        </Reveal>

        <Reveal as="aside" delay={120} className="ct-letter__side">
          <h2 className="ct-letter__side-title">What happens next</h2>
          <ol className="next">
            {NEXT.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <p className="ct-letter__note">
            Rather write it yourself? Email <a href={mailLink()}>{CONTACT.email}</a>
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
