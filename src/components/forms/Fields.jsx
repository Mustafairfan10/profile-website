import { useId, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import Sketch from '../ui/Sketch'
import { DIVISIONS } from '../../data/divisions'
import { fieldProblem, fileContentProblem, fileProblem } from '../../lib/leads'

/* What to say when the browser's own check fails (the field is empty, or
   not the kind of value its type asks for). */
const MISSING = {
  name: 'Please enter your name.',
  phone: 'Please enter a number we can call.',
  email: 'Please enter your email address.',
}

function nativeProblem(el) {
  const v = el.validity
  if (v.valueMissing) return MISSING[el.name] || (el.tagName === 'SELECT' ? 'Please choose one.' : 'Please fill this in.')
  if (v.typeMismatch) return 'That does not look right. Please check it.'
  if (v.rangeUnderflow || v.rangeOverflow) return 'Please choose a date from today onwards.'
  if (v.patternMismatch) return el.title || 'Please check this.'
  return el.validationMessage
}

/* A field with a floating label: the label rests inside the empty field and
   lifts above it on focus or once there is a value. The example text (the
   placeholder) shows only once the label has lifted; a blank one still lets
   CSS tell an empty field by :placeholder-shown.

   It checks itself as it is filled in (lib/leads.js fieldProblem, plus the
   browser's own required, type and pattern checks): first when the visitor
   leaves it having typed something, then on every keystroke, so a message
   clears the moment the value is right. On submit the form's check reaches
   every field; the browser's grey bubble is replaced by the message here. */
export function Field({ label, as = 'input', className = '', hint, required, placeholder = ' ', onBlur, onChange, ...props }) {
  const id = useId()
  const Tag = as
  const [problem, setProblem] = useState('')
  const [ok, setOk] = useState(false)
  const shown = useRef(false)

  const check = (el, show = shown.current) => {
    el.setCustomValidity(fieldProblem(el.name, el.value))
    const why = el.validity.valid ? '' : el.validity.customError ? el.validationMessage : nativeProblem(el)
    if (show) {
      shown.current = true
      setProblem(why)
      setOk(!why && el.value.trim() !== '')
    }
    return why
  }

  const describedBy = [hint && `${id}-hint`, problem && `${id}-err`].filter(Boolean).join(' ') || undefined

  return (
    <div className={`field field--float ${as === 'textarea' ? 'field--area' : ''} ${problem ? 'is-wrong' : ''} ${ok ? 'is-right' : ''} ${className}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="field__req" aria-hidden="true"> *</span>}
      </label>
      <Tag
        id={id}
        required={required}
        placeholder={placeholder}
        maxLength={as === 'textarea' ? 2000 : 160}
        aria-invalid={problem ? true : undefined}
        aria-describedby={describedBy}
        onChange={(e) => {
          onChange?.(e)
          check(e.target)
        }}
        onBlur={(e) => {
          onBlur?.(e)
          check(e.target, shown.current || e.target.value.trim() !== '')
        }}
        onInvalid={(e) => {
          e.preventDefault()
          check(e.target, true)
          // The first field that is wrong takes the focus, as the bubble would have.
          const form = e.target.form
          if (form && form.querySelector(':invalid') === e.target) e.target.focus()
        }}
        {...props}
      />
      {ok && <Icon name="check" size={14} className="field__ok" />}
      {problem && (
        <span id={`${id}-err`} className="field__error" role="alert">
          {problem}
        </span>
      )}
      {hint && (
        <span id={`${id}-hint`} className="field__hint">
          {hint}
        </span>
      )}
    </div>
  )
}

/* A quantity: a number, perhaps with its unit ("500", "1,000 pcs"); lib/leads.js checks the same. */
export const QUANTITY_PATTERN = "\\d[\\d,.\\s]{0,11}(\\s?\\p{L}{1,12})?"

/* A name: letters in any script, with spaces, dots, apostrophes and hyphens
   (the same rule lib/leads.js enforces before anything is sent). */
export function NameField({ label = 'Full name', ...props }) {
  return (
    <Field
      label={label}
      name="name"
      autoComplete="name"
      pattern="[\p{L}\p{M}][\p{L}\p{M} .'’\-]{1,79}"
      title="Your name, in letters"
      maxLength={80}
      spellCheck={false}
      required
      {...props}
    />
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
      pattern="\+?[0-9\s\-]{10,18}"
      maxLength={18}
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
      return
    }
    setFileName(file?.name || '')
    // Then look inside: a file must really be the type its name says.
    fileContentProblem(file).then((bad) => {
      if (!bad || input.files?.[0] !== file) return
      input.value = ''
      setFileName('')
      setProblem(bad)
    })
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
                <Sketch name={d.icon} size={22} className="chip__icon" />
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

/**
 * Spam traps (checked by isBot in lib/leads.js): a field people never see,
 * and the time the form was shown, since a person takes more than a moment.
 */
export function Honeypot() {
  const [started] = useState(() => Date.now())
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <input type="hidden" name="started" value={started} />
    </div>
  )
}

/* The success doodle, drawn in the house's pen: a hand-drawn seal and red
   tick, little strokes of joy around it, and the enquiry flying off along a
   dotted loop as a paper plane. Each line draws itself in (components.css);
   without motion the drawing is simply there. */
function SuccessDoodle() {
  const mask = `ty-trail-${useId().replace(/[^\w-]/g, '')}`
  const trail = 'M156 64c20-6 31-24 21-35-10-10-25 1-16 12 10 11 33 1 46-16'
  return (
    <svg className="ty" viewBox="0 0 240 150" aria-hidden="true">
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse">
          <path className="ty__reveal" d={trail} pathLength="1" />
        </mask>
      </defs>

      {/* Sparkles and confetti */}
      <path className="ty__ink ty__pop" style={{ '--d': '1.05s' }} d="M50 30v14M43 37h14" />
      <path className="ty__red ty__pop" style={{ '--d': '1.2s' }} d="M196 118v10M191 123h10" />
      <circle className="ty__red ty__pop" style={{ '--d': '1.1s' }} cx="58" cy="122" r="2.4" />
      <circle className="ty__ink ty__pop" style={{ '--d': '1.25s' }} cx="214" cy="70" r="2" />
      <path className="ty__ink ty__pop" style={{ '--d': '1.15s' }} d="M28 82q4-5 8 0t8 0t8 0" />
      <path className="ty__red ty__pop" style={{ '--d': '1.3s' }} d="M188 96q3-4 6 0t6 0" />

      {/* Strokes of joy around the seal */}
      <g className="ty__burst">
        <path className="ty__red" d="M80 61l-7-4" />
        <path className="ty__ink" d="M97 44l-4-7" />
        <path className="ty__ink" d="M160 61l7-4" />
        <path className="ty__red" d="M77 100l-8 3" />
        <path className="ty__ink" d="M163 100l8 3" />
        <path className="ty__red" d="M120 132v8" />
      </g>

      {/* The seal: a pen circle that overshoots its start, a fainter second pass, the tick */}
      <path className="ty__soft ty__draw" style={{ '--d': '0.15s' }} d="M118 44c24-2 42 16 41 40-1 23-19 39-41 38-22-1-38-18-37-39 1-22 18-38 40-38" pathLength="1" />
      <path className="ty__ink ty__draw" style={{ '--d': '0.05s' }} d="M121 48c20 0 35 15 34 35 0 21-15 36-35 36-21 0-36-16-35-36 0-20 15-35 37-35" pathLength="1" />
      <path className="ty__tick ty__draw" style={{ '--d': '0.55s' }} d="M104 85l11 11 24-27" pathLength="1" />

      {/* The enquiry on its way: a dotted loop to a paper plane */}
      <path className="ty__dots" d={trail} mask={`url(#${mask})`} />
      <g className="ty__plane">
        <g transform="translate(207 31) rotate(-38)">
          <path className="ty__paper" d="M0 0L-22-9-15 0-22 9z" />
          <path className="ty__red" d="M-15 0H0" />
        </g>
      </g>
    </svg>
  )
}

export function ThankYou({ onReset }) {
  return (
    <div className="thanks" role="status">
      <SuccessDoodle />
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
