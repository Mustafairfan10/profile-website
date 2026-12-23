import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Logo } from '../brand/Brand'
import Icon from '../ui/Icon'
import { Button } from '../ui/UI'
import { NAV, CONTACT } from '../../data/site'
import { DIVISIONS, divisionPath } from '../../data/divisions'
import { telLink, mailLink } from '../../lib/contact'
import { useScrolled } from '../../lib/hooks'
import { logContactClick } from '../../lib/leads'

function DivisionsMenu({ active }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const closeTimer = useRef()
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState(pathname)
  // Navigating closes the menu (state is tied to the path it was opened on).
  const isOpen = open && openPath === pathname

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onClick = (e) => !wrap.current?.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [isOpen])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const show = () => {
    clearTimeout(closeTimer.current)
    setOpenPath(pathname)
    setOpen(true)
  }
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 160)
  }

  return (
    <div className={`nav-dd ${isOpen ? 'is-open' : ''}`} ref={wrap} onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        className={`nav__link ${active ? 'is-active' : ''}`}
        aria-expanded={isOpen}
        aria-controls="divisions-menu"
        onClick={() => (isOpen ? setOpen(false) : show())}
      >
        Divisions <Icon name="chevron" size={12} className="nav-dd__chev" />
      </button>
      <div className="nav-dd__panel" id="divisions-menu">
        <ul className="nav-dd__list">
          {DIVISIONS.map((d) => (
            <li key={d.id}>
              <NavLink to={divisionPath(d)} className="nav-dd__item" onClick={() => setOpen(false)}>
                <Icon name={d.icon} size={18} className="nav-dd__icon" />
                <span className="nav-dd__name">{d.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Header() {
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  // The mobile menu is "open for a path": navigating anywhere closes it without an effect.
  const [menuPath, setMenuPath] = useState(null)
  const menu = menuPath === pathname
  // Home, at the top: the header is see-through over the hero (white logo and
  // links); it turns back into the white bar once the page scrolls.
  const over = pathname === '/' && !scrolled && !menu

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu)
    const onKey = (e) => e.key === 'Escape' && setMenuPath(null)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [menu])

  const isActive = (to) =>
    to === '/'
      ? pathname === '/'
      : to === '/gallery'
        ? pathname.startsWith('/gallery') || pathname.startsWith('/case-studies')
        : pathname.startsWith(to)

  // The logo is the way home, so "Home" leaves the bar; the rest split in two.
  const links = NAV.filter((n) => n.to !== '/')
  const half = Math.ceil(links.length / 2)
  const [navLeft, navRight] = [links.slice(0, half), links.slice(half)]
  const navItem = (item) => (
    <li key={item.to}>
      {item.dropdown ? (
        <DivisionsMenu active={isActive(item.to)} />
      ) : (
        <Link to={item.to} className={`nav__link ${isActive(item.to) ? 'is-active' : ''}`} aria-current={isActive(item.to) ? 'page' : undefined}>
          {item.label}
        </Link>
      )}
    </li>
  )

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menu ? 'is-menu' : ''} ${pathname === '/' ? 'is-home' : ''} ${over ? 'is-over' : ''}`}>
        <div className="site-header__inner container">
          {/* The logo in the centre, three links either side, each group drawn
              toward it by a hairline ending in the thread's red diamond. On
              phones only the logo shows here; the links live in the menu. */}
          <nav className="nav" aria-label="Main">
            <ul className="nav__side nav__side--l">
              {navLeft.map(navItem)}
              <li className="nav__rule" aria-hidden="true" />
            </ul>
            <Link to="/" className="site-header__logo" aria-label="Profile, since 1988, home">
              <Logo className="site-header__mark" />
              <Logo variant="light" className="site-header__mark site-header__mark--light" />
            </Link>
            <ul className="nav__side nav__side--r">
              <li className="nav__rule" aria-hidden="true" />
              {navRight.map(navItem)}
            </ul>
          </nav>

          <button
            type="button"
            className={`burger ${menu ? 'is-open' : ''}`}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenuPath(menu ? null : pathname)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menu ? 'is-open' : ''}`} aria-hidden={!menu} inert={!menu}>
        <div className="mobile-menu__inner container">
          <nav aria-label="Mobile">
            <ol className="mobile-menu__list">
              {NAV.filter((n) => !n.dropdown).map((item, i) => (
                <li key={item.to} style={{ '--i': i }}>
                  <Link to={item.to} className={isActive(item.to) ? 'is-active' : ''}>
                    <span className="mobile-menu__num">{['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
            <p className="mobile-menu__label">Our divisions</p>
            <ul className="mobile-menu__divs">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link to={divisionPath(d)} className={pathname === divisionPath(d) ? 'is-active' : ''}>
                    <span>{d.name}</span>
                    <Icon name="arrow" size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <Button to="/contact" variant="primary" className="btn--block">Get a quote</Button>
            <a href={telLink()} onClick={() => logContactClick('call')}>{CONTACT.phoneDisplay}</a>
            <a href={mailLink()}>{CONTACT.email}</a>
          </div>
        </div>
      </div>
    </>
  )
}
