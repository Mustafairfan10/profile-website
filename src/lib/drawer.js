import { prefersReducedMotion } from './hooks'

/**
 * The side drawers (price request, consultation) slide out before they close.
 * The class plays the exit animation (components.css); the timer is a backstop
 * in case the animation never reports its end. With reduced motion it closes
 * at once.
 */
export function closeDrawer(dialog) {
  if (!dialog?.open || dialog.classList.contains('is-closing')) return
  if (prefersReducedMotion()) return dialog.close()
  const done = () => {
    clearTimeout(timer)
    dialog.classList.remove('is-closing')
    dialog.close()
  }
  const timer = setTimeout(done, 400)
  dialog.classList.add('is-closing')
  dialog.querySelector('.price-dialog__sheet')?.addEventListener('animationend', done, { once: true })
}

/** Escape slides the drawer out too, instead of closing it on the spot. */
export function onDrawerCancel(e) {
  e.preventDefault()
  closeDrawer(e.currentTarget)
}
