import { useEffect, useRef, useState } from 'react'
import { Field, FileField, NameField, Honeypot, PhoneField, ThankYou } from './Fields'
import { Lockup } from '../brand/Brand'
import Icon from '../ui/Icon'
import { CONTACT } from '../../data/site'
import { telLink, waLink } from '../../lib/contact'
import { isBot, leadErrorText, logContactClick, submitLead } from '../../lib/leads'
import { closeDrawer, onDrawerCancel } from '../../lib/drawer'

/**
 * A division's enquiry form as a dialog instead of a page section (used on
 * the print, merch, architecture, facilities and events pages). Anything that links to #enquire opens it: the hero's
 * order button, "Book a free consultation", and links from other pages such
 * as blog posts. Same styles as the price request dialog.
 */

const HASH = '#enquire'
// Set on <html> while a page intro plays: print's press (PressIntro.jsx),
// merch's stamp (LogoIntro.jsx).
const INTRO_LOCKS = ['press-intro-open', 'logo-intro-open']

/* Runs fn once the page intro has finished (at once if none is playing). */
function afterIntro(fn) {
  const html = document.documentElement
  const playing = () => INTRO_LOCKS.some((c) => html.classList.contains(c))
  if (!playing()) {
    fn()
    return () => {}
  }
  const watch = new MutationObserver(() => {
    if (playing()) return
    watch.disconnect()
    fn()
  })
  watch.observe(html, { attributes: true, attributeFilter: ['class'] })
  return () => watch.disconnect()
}

export default function ConsultDialog({ d }) {
  const dialog = useRef(null)
  const [state, setState] = useState('idle') // idle | sending | done | error
  const [why, setWhy] = useState('')

  // Open from any #enquire link on the page, and when the address arrives with
  // #enquire (a link from another page, or a typed address).
  useEffect(() => {
    let cancel = () => {}
    const open = () => {
      cancel()
      cancel = afterIntro(() => {
        const el = dialog.current
        if (!el || el.open) return
        setState((s) => (s === 'done' ? 'idle' : s))
        el.showModal()
        document.documentElement.classList.add('modal-open')
        requestAnimationFrame(() => el.querySelector('input[name="name"]')?.focus())
      })
    }
    const sync = () => window.location.hash === HASH && open()
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (!e.target.closest?.(`a[href="${HASH}"]`)) return
      e.preventDefault() // no jump and no extra history entry
      open()
    }
    sync()
    window.addEventListener('hashchange', sync)
    document.addEventListener('click', onClick)
    return () => {
      cancel()
      window.removeEventListener('hashchange', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  // On close: give the scroll back and drop #enquire, so the same link opens it again.
  useEffect(() => {
    const el = dialog.current
    const onClose = () => {
      document.documentElement.classList.remove('modal-open')
      if (window.location.hash === HASH) {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
      }
    }
    el?.addEventListener('close', onClose)
    return () => {
      el?.removeEventListener('close', onClose)
      // Left the page with the dialog open (back button): never keep the page locked.
      document.documentElement.classList.remove('modal-open')
    }
  }, [])

  const close = () => closeDrawer(dialog.current)

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (isBot(data)) return // spam traps: drop quietly
    setState('sending')
    try {
      await submitLead({
        sourceType: 'form',
        divisions: [d.id],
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
    <dialog
      ref={dialog}
      className="price-dialog consult-dialog"
      aria-labelledby="consult-title"
      onCancel={onDrawerCancel}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="price-dialog__sheet">
        <button type="button" className="price-dialog__close" onClick={close} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
        {state === 'done' ? (
          <ThankYou />
        ) : (
          <>
            <header className="price-dialog__head">
              <Lockup code={d.code} size="sm" />
              <h2 id="consult-title">Book a free consultation</h2>
              <p>{d.consultText}</p>
            </header>
            <form className="form" onSubmit={onSubmit}>
              <div className="form__row">
                <NameField label="Full name" />
                <PhoneField />
              </div>
              <Field label="Company" name="company" autoComplete="organization" placeholder="Company or organisation" />
              <Field label="What do you need?" name="message" as="textarea" rows={3} placeholder="Product, quantity, deadline…" />
              <FileField />
              <Honeypot />
              {state === 'error' && <p className="form__error" role="alert">{why}</p>}
              <div className="price-dialog__foot">
                <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Request a callback'}</span>
                  <Icon name="arrow" size={16} className="btn__icon" />
                </button>
                <p className="consult-dialog__direct">
                  Prefer to talk now?{' '}
                  <a href={waLink(d.whatsapp)} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp', d.id)}>
                    WhatsApp us
                  </a>{' '}
                  or call{' '}
                  <a href={telLink()} onClick={() => logContactClick('call', d.id)}>
                    {CONTACT.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}
