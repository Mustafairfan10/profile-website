import { useState } from 'react'
import { DivisionChips, Field, Honeypot, PhoneField, ThankYou } from './Fields'
import { Reveal, Section } from '../ui/UI'
import Icon from '../ui/Icon'
import { CONTACT } from '../../data/site'
import { telLink, waLink } from '../../lib/contact'
import { logContactClick, submitLead } from '../../lib/leads'

/**
 * The home page's enquiry: two fields and a button. Picking a division is
 * optional; the team asks the rest on the call. The full form, with a file
 * upload and a brief, lives on each division page and on Contact.
 */
export default function QuickEnquiry() {
  const [divisions, setDivisions] = useState([])
  const [state, setState] = useState('idle') // idle | sending | done | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) return // honeypot
    setState('sending')
    try {
      await submitLead({ sourceType: 'form', divisions, name: data.get('name'), phone: data.get('phone') })
      setState('done')
      setDivisions([])
      form.reset()
    } catch {
      setState('error')
    }
  }

  return (
    <Section tone="white" className="quick" id="enquire">
      <div className="quick__grid">
        <div className="quick__intro">
          <h2 className="h2 quick__title">Tell us what you need</h2>
          <p className="quick__text">Leave a name and a number; we call you back within one working day.</p>
          <p className="quick__direct">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp')}>
              <Icon name="whatsapp" size={17} />
              <span>WhatsApp us</span>
            </a>
            <a href={telLink()} onClick={() => logContactClick('call')}>
              <Icon name="phone" size={16} />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </p>
        </div>

        <Reveal className="quick__panel">
          {state === 'done' ? (
            <ThankYou onReset={() => setState('idle')} />
          ) : (
            <form onSubmit={onSubmit} className="form quick__form">
              <DivisionChips value={divisions} onChange={setDivisions} short label="Which division? (optional)" />
              <div className="quick__row">
                <Field label="Your name" name="name" autoComplete="name" placeholder="Full name" required />
                <PhoneField />
                <button type="submit" className="btn btn--primary quick__submit" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Call me back'}</span>
                  <Icon name="arrow" size={16} className="btn__icon" />
                </button>
              </div>
              <Honeypot />
              {state === 'error' && (
                <p className="form__error" role="alert">
                  Something went wrong. Please try again, or reach us on WhatsApp.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
