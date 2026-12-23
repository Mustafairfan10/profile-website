import { useId, useState } from 'react'
import Icon from '../ui/Icon'
import { DIVISIONS } from '../../data/divisions'
import { fileProblem } from '../../lib/leads'

export function Field({ label, as = 'input', className = '', hint, required, ...props }) {
  const id = useId()
  const Tag = as
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="field__req" aria-hidden="true"> *</span>}
      </label>
      <Tag id={id} required={required} maxLength={as === 'textarea' ? 2000 : 160} {...props} />
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  )
}

export function PhoneField(props) {
  return (
    <Field
      label="Phone / WhatsApp"
      name="phone"
      type="tel"
      inputMode="numeric"
      autoComplete="tel"
      placeholder="03XX XXXXXXX"
      pattern="[0-9+\s\-]{10,16}"
      title="Enter a phone number, e.g. 0300 1234567"
      required
      {...props}
    />
  )
}

export function FileField({ label = 'Upload your file (optional)', name = 'file' }) {
  const id = useId()
  const [fileName, setFileName] = useState('')
  const [problem, setProblem] = useState('')
  const onChange = (e) => {
    const input = e.target
    const file = input.files?.[0]
    const why = fileProblem(file)
    setProblem(why)
    if (why) {
      input.value = ''
      setFileName('')
    } else {
      setFileName(file?.name || '')
    }
  }
  return (
    <div className="field field--file">
      <span className="field__label">{label}</span>
      <label htmlFor={id} className="file-drop">
        <Icon name="upload" size={18} />
        <span>{fileName || 'Choose a file: PDF, AI, JPG or PNG, up to 20MB'}</span>
      </label>
      <input
        id={id}
        name={name}
        type="file"
        className="visually-hidden"
        accept=".pdf,.ai,.eps,.psd,.jpg,.jpeg,.png,.zip"
        aria-describedby={problem ? `${id}-err` : undefined}
        onChange={onChange}
      />
      {problem && <span id={`${id}-err`} className="field__error" role="alert">{problem}</span>}
    </div>
  )
}

/** Division chips (multi-select). Scroll sideways on mobile (brief §9.8). */
/* icons: each chip shows its division's icon in place of the tick box. */
export function DivisionChips({ value, onChange, short = false, icons = false, label = 'What do you need help with?' }) {
  const toggle = (id) => onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id])
  return (
    <fieldset className={`chips ${icons ? 'chips--icons' : ''}`}>
      <legend>{label}</legend>
      <div className="chips__row">
        {DIVISIONS.map((d) => {
          const on = value.includes(d.id)
          return (
            <button type="button" key={d.id} className={`chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(d.id)}>
              {icons ? (
                <Icon name={d.icon} size={16} className="chip__icon" />
              ) : (
                <span className="chip__tick" aria-hidden="true">
                  <Icon name="check" size={11} />
                </span>
              )}
              {short ? d.code.charAt(0) + d.code.slice(1).toLowerCase() : d.name}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Hidden honeypot field for spam protection. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

export function ThankYou({ onReset }) {
  return (
    <div className="thanks" role="status">
      <span className="thanks__seal" aria-hidden="true">
        <Icon name="check" size={26} />
      </span>
      <h3>Thank you.</h3>
      <p>Our team will call you back within one working day.</p>
      {onReset && (
        <button type="button" className="arrow-link" onClick={onReset}>
          <span>Send another enquiry</span>
        </button>
      )}
    </div>
  )
}
