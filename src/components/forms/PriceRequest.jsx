import { useCallback, useEffect, useRef, useState } from 'react'
import { Field, FileField, NameField, Honeypot, PhoneField, QUANTITY_PATTERN, ThankYou } from './Fields'
import { Lockup } from '../brand/Brand'
import Icon from '../ui/Icon'
import { divisionById } from '../../data/divisions'
import { isBot, leadErrorText, submitLead } from '../../lib/leads'
import { closeDrawer, onDrawerCancel } from '../../lib/drawer'
import { PriceRequestContext as Ctx } from './priceContext'

/**
 * "Request a price" (brief §9.6): a short form pre-filled with the product.
 * Every request becomes a lead with sourceType "price_request".
 */

/* The detail fields, by kind of request: [name, label, placeholder,
   inputMode]. Printed and branded goods ask for quantity and finish; a
   building service asks about the site. The first three share a row. */
const GOODS = (isPrint) => [
  ['quantity', 'Quantity', 'e.g. 500', 'numeric'],
  ['size', 'Size', 'e.g. A4'],
  ['paper', isPrint ? 'Paper' : 'Material', isPrint ? 'e.g. 350gsm' : 'e.g. cotton'],
  ['finish', 'Finish', isPrint ? 'Matte, gloss, foil…' : 'Print, embroidery…'],
  ['budget', 'Budget (PKR)', 'Optional'],
]
const SITE_FIELDS = [
  ['site', 'Building or site', 'e.g. head office, Blue Area'],
  ['area', 'Area', 'e.g. 20,000 sq ft'],
  ['frequency', 'How often', 'Daily, weekly…'],
  ['start', 'Start date', 'e.g. 1 March'],
  ['budget', 'Budget (PKR / month)', 'Optional'],
]
const fieldsFor = (division) => (division === 'facilities' ? SITE_FIELDS : GOODS(!division || division === 'print'))

export function PriceRequestProvider({ children }) {
  const dialog = useRef(null)
  const [item, setItem] = useState(null) // { product, division }
  const [state, setState] = useState('idle')
  const [why, setWhy] = useState('')

  const open = useCallback((next) => {
    setItem(next)
    setState('idle')
    dialog.current?.showModal()
    document.documentElement.classList.add('modal-open')
    // Start in the first field (after React has rendered the new product).
    requestAnimationFrame(() => dialog.current?.querySelector('input[name="name"]')?.focus())
  }, [])

  const close = () => closeDrawer(dialog.current)

  useEffect(() => {
    const d = dialog.current
    const onClose = () => document.documentElement.classList.remove('modal-open')
    d?.addEventListener('close', onClose)
    return () => d?.removeEventListener('close', onClose)
  }, [])

  const fields = fieldsFor(item?.division)
  const field = ([name, label, placeholder, inputMode]) => (
    <Field
      key={name}
      label={label}
      name={name}
      placeholder={placeholder}
      inputMode={inputMode}
      maxLength={name === 'quantity' ? 24 : 80}
      {...(name === 'quantity' ? { pattern: QUANTITY_PATTERN, title: 'A number, e.g. 500' } : {})}
    />
  )

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (isBot(data)) return // spam traps: drop quietly
    setState('sending')
    try {
      await submitLead({
        sourceType: 'price_request',
        divisions: item?.division ? [item.division] : [],
        product: item?.product,
        name: data.get('name'),
        phone: data.get('phone'),
        message: [...fields.map(([k]) => k), 'notes']
          .map((k) => data.get(k) && `${k}: ${data.get(k)}`)
          .filter(Boolean)
          .join('\n'),
        details: Object.fromEntries(fields.map(([k]) => [k, data.get(k)])),
        file: data.get('file')?.size ? data.get('file') : null,
      })
      setState('done')
    } catch (err) {
      setWhy(leadErrorText(err))
      setState('error')
    }
  }

  const div = item?.division && divisionById(item.division)

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="price-dialog"
        aria-labelledby="price-title"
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
                {div && <Lockup code={div.code} size="sm" />}
                <h2 id="price-title">{item?.product}</h2>
                <p>Tell us a little more and we will send a price within one working day.</p>
              </header>
              <form className="form" onSubmit={onSubmit}>
                <div className="form__row">
                  <NameField label="Full name" />
                  <PhoneField />
                </div>
                <div className="form__row form__row--3">{fields.slice(0, 3).map(field)}</div>
                <div className="form__row">{fields.slice(3).map(field)}</div>
                {item?.division !== 'facilities' && <FileField />}
                <Honeypot key={item?.product} />
                {state === 'error' && <p className="form__error" role="alert">{why}</p>}
                <div className="price-dialog__foot">
                  <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
                    <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Request a price'}</span>
                    <Icon name="arrow" size={16} className="btn__icon" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </dialog>
    </Ctx.Provider>
  )
}
