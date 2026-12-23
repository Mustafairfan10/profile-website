import { useCallback, useEffect, useRef, useState } from 'react'
import { Field, FileField, Honeypot, PhoneField, ThankYou } from './Fields'
import { Lockup } from '../brand/Brand'
import Icon from '../ui/Icon'
import { divisionById } from '../../data/divisions'
import { submitLead } from '../../lib/leads'
import { PriceRequestContext as Ctx } from './priceContext'

/**
 * "Request a price" (brief §9.6): a short form pre-filled with the product.
 * Every request becomes a lead with sourceType "price_request".
 */

export function PriceRequestProvider({ children }) {
  const dialog = useRef(null)
  const [item, setItem] = useState(null) // { product, division }
  const [state, setState] = useState('idle')

  const open = useCallback((next) => {
    setItem(next)
    setState('idle')
    dialog.current?.showModal()
    document.documentElement.classList.add('modal-open')
    // Start in the first field (after React has rendered the new product).
    requestAnimationFrame(() => dialog.current?.querySelector('input[name="name"]')?.focus())
  }, [])

  const close = () => dialog.current?.close()

  useEffect(() => {
    const d = dialog.current
    const onClose = () => document.documentElement.classList.remove('modal-open')
    d?.addEventListener('close', onClose)
    return () => d?.removeEventListener('close', onClose)
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('website')) return
    setState('sending')
    try {
      await submitLead({
        sourceType: 'price_request',
        divisions: item?.division ? [item.division] : [],
        product: item?.product,
        name: data.get('name'),
        phone: data.get('phone'),
        message: ['quantity', 'size', 'paper', 'finish', 'budget', 'notes']
          .map((k) => data.get(k) && `${k}: ${data.get(k)}`)
          .filter(Boolean)
          .join('\n'),
        details: Object.fromEntries(['quantity', 'size', 'paper', 'finish', 'budget'].map((k) => [k, data.get(k)])),
        file: data.get('file')?.size ? data.get('file') : null,
      })
      setState('done')
    } catch {
      setState('error')
    }
  }

  const div = item?.division && divisionById(item.division)
  const isPrint = !item?.division || item.division === 'print'

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="price-dialog"
        aria-labelledby="price-title"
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
                  <Field label="Full name" name="name" autoComplete="name" required />
                  <PhoneField />
                </div>
                <div className="form__row form__row--3">
                  <Field label="Quantity" name="quantity" inputMode="numeric" placeholder="e.g. 500" />
                  <Field label="Size" name="size" placeholder="e.g. A4" />
                  <Field label={isPrint ? 'Paper' : 'Material'} name="paper" placeholder={isPrint ? 'e.g. 350gsm' : 'e.g. cotton'} />
                </div>
                <div className="form__row">
                  <Field label="Finish" name="finish" placeholder={isPrint ? 'Matte, gloss, foil…' : 'Print, embroidery…'} />
                  <Field label="Budget (PKR)" name="budget" placeholder="Optional" />
                </div>
                <FileField />
                <Honeypot />
                {state === 'error' && <p className="form__error" role="alert">Something went wrong. Please try again.</p>}
                <button type="submit" className="btn btn--primary btn--block" disabled={state === 'sending'}>
                  <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Request a price'}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </Ctx.Provider>
  )
}
