import { useRef, useState } from 'react'
import { Field, FileField, Honeypot, PhoneField, ThankYou } from '../components/forms/Fields'
import Icon from '../components/ui/Icon'
import { Reveal, Section, Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'
import { DIVISIONS, divisionById } from '../data/divisions'
import { CONTACT, HEARD_FROM } from '../data/site'
import { mailLink, telLink, waLink } from '../lib/contact'
import { imageSrc } from '../lib/images'
import { logContactClick, submitLead } from '../lib/leads'

const STEPS = ['Choose a division', 'Your requirement', 'Your details']

function QuoteForm() {
  const [step, setStep] = useState(0)
  const [divisions, setDivisions] = useState([])
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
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
    const bad = fields.find((f) => !f.checkValidity())
    if (bad) bad.reportValidity()
    return !bad
  }

  const toggle = (id) => setDivisions((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!validStep(2)) return
    const data = new FormData(e.currentTarget)
    if (data.get('website')) return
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
        message: [data.get('quantity') && `Quantity: ${data.get('quantity')}`, data.get('deadline') && `Deadline: ${data.get('deadline')}`, data.get('details')]
          .filter(Boolean)
          .join('\n'),
        file: data.get('file')?.size ? data.get('file') : null,
      })
      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="quote-form letter">
        <ThankYou />
      </div>
    )
  }

  return (
    <form ref={formRef} className="quote-form letter form" onSubmit={onSubmit} noValidate>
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
          <legend className="quote-step__title">Step 1: Which division do you need?</legend>
          <div className="div-picker">
            {DIVISIONS.map((d, i) => {
              const on = divisions.includes(d.id)
              return (
                <button type="button" key={d.id} className={`div-pick ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(d.id)}>
                  <img className="div-pick__img" src={imageSrc(`${d.image}-sm`)} alt="" loading="lazy" decoding="async" />
                  <span className="div-pick__num">{['I', 'II', 'III', 'IV', 'V'][i]}</span>
                  <span className="div-pick__name">{d.name}</span>
                  <span className="div-pick__tick" aria-hidden="true"><Icon name="check" size={14} /></span>
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* Step 2 */}
        <fieldset className={`quote-step ${step === 1 ? 'is-active' : ''}`} hidden={step !== 1} data-step="1">
          <legend className="quote-step__title">Step 2: Your requirement</legend>
          <div className="form__row">
            <div className="field">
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
            <Field label="Quantity" name="quantity" inputMode="numeric" placeholder="e.g. 500" maxLength={40} />
          </div>
          <div className="form__row">
            <Field label="Deadline" name="deadline" type="date" min={today} />
            <FileField />
          </div>
          <Field label="Anything else?" name="details" as="textarea" rows={4} placeholder="Size, paper, finish, budget…" maxLength={2000} />
        </fieldset>

        {/* Step 3 */}
        <fieldset className={`quote-step ${step === 2 ? 'is-active' : ''}`} hidden={step !== 2} data-step="2">
          <legend className="quote-step__title">Step 3: Your details</legend>
          <div className="form__row">
            <Field label="Full name" name="name" autoComplete="name" required maxLength={80} />
            <PhoneField maxLength={16} />
          </div>
          <div className="form__row">
            <Field label="Email" name="email" type="email" autoComplete="email" maxLength={120} />
            <Field label="Company" name="company" autoComplete="organization" maxLength={120} />
          </div>
          <div className="field">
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
            <span className="btn__label">← Back</span>
          </button>
        ) : (
          <span className="quote-form__hint">Three short steps. We reply within one working day.</span>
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

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`
  return (
    <>
      <Seo
        title="Contact and get a quote"
        path="/contact"
        description="Get a quote from Profile in Islamabad for printing, facility management, interiors, corporate gifts or events. WhatsApp, call or send a request."
      />
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        lines={['Whatever you need done,', 'start here.']}
        sub="Three short steps. Our team replies within one working day."
        className="page-hero--compact"
      />

      <Section tone="paper" className="contact">
        <div className="contact__grid">
          <Reveal>
            <QuoteForm />
          </Reveal>

          <Reveal delay={150} className="contact__side">
            <h2 className="h3">Reach the right team directly</h2>
            <div className="direct">
              <a className="direct__item direct__item--wa" href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp')}>
                <Icon name="whatsapp" size={24} />
                <span><small>Chat on WhatsApp</small>{CONTACT.whatsappDisplay}</span>
                <Icon name="arrowUpRight" size={18} className="direct__go" />
              </a>
              <a className="direct__item" href={telLink()} onClick={() => logContactClick('call')}>
                <Icon name="phone" size={22} />
                <span><small>Call us</small>{CONTACT.phoneDisplay}</span>
                <Icon name="arrowUpRight" size={18} className="direct__go" />
              </a>
              <a className="direct__item" href={mailLink()}>
                <Icon name="mail" size={22} />
                <span><small>Email</small>{CONTACT.email}</span>
                <Icon name="arrowUpRight" size={18} className="direct__go" />
              </a>
            </div>
            <ul className="visit">
              <li><Icon name="pin" size={17} /> {CONTACT.addressLine}, {CONTACT.addressCity}</li>
              <li><Icon name="clock" size={17} /> {CONTACT.hours}</li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="map">
          <iframe
            title="Map: Profile studio location"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </Reveal>
      </Section>
    </>
  )
}
