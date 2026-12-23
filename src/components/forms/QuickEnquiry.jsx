import { useState } from 'react'
import { Link } from 'react-router'
import { DivisionChips, NameField, Honeypot, PhoneField, ThankYou } from './Fields'
import { Reveal, Section } from '../ui/UI'
import Icon from '../ui/Icon'
import { CONTACT } from '../../data/site'
import { telLink, waLink } from '../../lib/contact'
import { isBot, leadErrorText, logContactClick, submitLead } from '../../lib/leads'

/**
 * The home page's enquiry: two fields and a button. Picking a division is
 * optional; the team asks the rest on the call. The full form, with a file
 * upload and a brief, lives on each division page and on Contact.
 */
export default function QuickEnquiry() {
  const [divisions, setDivisions] = useState([])
  const [state, setState] = useState('idle') // idle | sending | done | error
  const [why, setWhy] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (isBot(data)) return // spam traps: drop quietly
    setState('sending')
    try {
      await submitLead({ sourceType: 'form', divisions, name: data.get('name'), phone: data.get('phone') })
      setState('done')
      setDivisions([])
      form.reset()
    } catch (err) {
      setWhy(leadErrorText(err))
      setState('error')
    }
  }

  return (
    <Section tone="white" className="quick" id="enquire">
      <div className="quick__grid">
        <div className="quick__intro">
          <h2 className="h2 quick__title">Got something in mind?</h2>
          <p className="quick__text">Leave your number and the right team will call you back.</p>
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

        {/* The card hangs on two red cords from above the section. */}
        <Reveal className="quick__hang">
          <span className="quick__cord quick__cord--l" aria-hidden="true" />
          <span className="quick__cord quick__cord--r" aria-hidden="true" />
          <div className="quick__panel">
          {state === 'done' ? (
            <ThankYou onReset={() => setState('idle')} />
          ) : (
            <form onSubmit={onSubmit} className="form quick__form" aria-labelledby="quick-form-title">
              <header className="quick__head">
                <h3 id="quick-form-title" className="quick__head-title">Request a call back</h3>
                <p className="quick__head-note">We reply within one working day</p>
              </header>
              <DivisionChips value={divisions} onChange={setDivisions} short icons label="What's it about? (optional)" />
              <div className="quick__row">
                <NameField label="Your name" placeholder="Full name" />
                <PhoneField />
                <button type="submit" className="btn btn--primary quick__submit" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Call me back'}</span>
                  <Icon name="arrow" size={16} className="btn__icon" />
                </button>
              </div>
              <p className="quick__note">
                We use your number only to call you back. <Link to="/privacy">Privacy policy</Link>
              </p>
              <Honeypot />
              {state === 'error' && (
                <p className="form__error" role="alert">{why}</p>
              )}
            </form>
          )}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
