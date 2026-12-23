import { useState } from 'react'
import { DivisionChips, Field, FileField, NameField, Honeypot, PhoneField, ThankYou } from './Fields'
import { Reveal, Section, LineReveal } from '../ui/UI'
import Icon from '../ui/Icon'
import { CONTACT } from '../../data/site'
import { telLink, waLink } from '../../lib/contact'
import { isBot, leadErrorText, logContactClick, submitLead } from '../../lib/leads'

/**
 * The standard lead form section (brief §7 "Lead form"), reused on Home,
 * division pages, gallery and case studies. Set like a letter on paper.
 */
export default function LeadForm({
  numeral,
  preselect = [],
  title = 'Tell us what you need',
  intro = 'Pick a division, add a few details and our team will call you back within one working day.',
  upload = false,
  whatsappText,
  division,
  tone = 'paper',
}) {
  const [divisions, setDivisions] = useState(preselect)
  const [state, setState] = useState('idle') // idle | sending | done | error
  const [why, setWhy] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (isBot(data)) return // spam traps: drop quietly
    setState('sending')
    try {
      await submitLead({
        sourceType: 'form',
        divisions,
        name: data.get('name'),
        phone: data.get('phone'),
        company: data.get('company'),
        message: data.get('message'),
        file: data.get('file')?.size ? data.get('file') : null,
      })
      setState('done')
      form.reset()
    } catch (err) {
      setWhy(leadErrorText(err))
      setState('error')
    }
  }

  return (
    <Section numeral={numeral} tone={tone} className="lead" id="enquire">
      <div className="lead__grid">
        <div className="lead__intro">
          <LineReveal as="h2" lines={[title]} className="h2 lead__title" />
          <Reveal as="p" delay={200} className="lead__text">{intro}</Reveal>

          <Reveal delay={260} as="ul" className="lead__direct">
            <li>
              <a href={waLink(whatsappText)} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp', division)}>
                <Icon name="whatsapp" size={18} />
                <span><small>WhatsApp</small>{CONTACT.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a href={telLink()} onClick={() => logContactClick('call', division)}>
                <Icon name="phone" size={17} />
                <span><small>Call</small>{CONTACT.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <span className="lead__visit">
                <Icon name="pin" size={17} />
                <span><small>Visit our studio</small>{CONTACT.addressLine}, {CONTACT.addressCity}</span>
              </span>
            </li>
          </Reveal>
          <Reveal delay={320} as="p" className="lead__sign">
            <span className="script">With care, since 1988</span>
            <small>The Profile team</small>
          </Reveal>
        </div>

        {/* One card, three short numbered steps: what, who, and (if they like) more. */}
        <Reveal delay={120} className="lead__panel">
          {state === 'done' ? (
            <ThankYou onReset={() => setState('idle')} />
          ) : (
            <form onSubmit={onSubmit} className="form lead__form" aria-labelledby="lead-form-title">
              <header className="lead__head">
                <p id="lead-form-title" className="lead__head-title">Request a callback</p>
                <p className="lead__head-note">We reply within one working day</p>
              </header>

              <DivisionChips value={divisions} onChange={setDivisions} short icons label="What do you need?" />

              <fieldset className="lead__part">
                <legend className="lead__legend">How can we reach you?</legend>
                <div className="form__row">
                  <NameField label="Your name" placeholder="Full name" />
                  <PhoneField />
                </div>
              </fieldset>

              <fieldset className="lead__part">
                <legend className="lead__legend">
                  Anything else? <span className="lead__optional">Optional</span>
                </legend>
                <div className="form__row">
                  <Field label="Company" name="company" autoComplete="organization" placeholder="Company or organisation" />
                  {upload ? <FileField /> : <span aria-hidden="true" />}
                </div>
                <Field label="A few words about the job" name="message" as="textarea" rows={2} placeholder="Quantity, deadline, location…" />
              </fieldset>

              <Honeypot />
              {state === 'error' && <p className="form__error" role="alert">{why}</p>}
              <div className="lead__send">
                <button type="submit" className="btn btn--primary lead__submit" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Request a callback'}</span>
                  <Icon name="arrow" size={16} className="btn__icon" />
                </button>
                <p className="form__note">Only name and phone are needed. Your details stay with Profile.</p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
