import { Link, useLocation } from 'react-router'
import { Logo } from '../brand/Brand'
import Icon from '../ui/Icon'
import { Button } from '../ui/UI'
import { CONTACT, SITE, SOCIAL } from '../../data/site'
import { DIVISIONS, divisionPath } from '../../data/divisions'
import { mailLink, mapLink, telLink, waLink } from '../../lib/contact'
import { logContactClick } from '../../lib/leads'
import { openCookieSettings } from '../../lib/consent'

// The brief fixes the copyright line to at least 2027 (launch year).
const YEAR = Math.max(new Date().getFullYear(), 2027)

export default function Footer() {
  // Home ends with its own enquiry form, so it skips the "work together" band.
  const { pathname } = useLocation()
  return (
    <footer className="site-footer">
      <div className="container">
        {pathname !== '/' && (
          <div className="footer-cta">
            <h2 className="footer-cta__title">
              Let&rsquo;s work together<span className="footer-cta__stop">.</span>
            </h2>
            <div className="footer-cta__actions">
              <Button to="/contact" variant="primary" icon="arrow">Get in touch</Button>
              <Button href={waLink()} variant="outline" iconLeft="whatsapp" track="whatsapp">WhatsApp</Button>
            </div>
          </div>
        )}

        <div className="footer-cols">
          <div className="footer-brand">
            {/* The logo between two red rules, as it sits in the header. */}
            <div className="footer-brand__mark">
              <span className="footer-brand__rule" aria-hidden="true" />
              <Link to="/" aria-label="Profile, home" className="footer-brand__logo">
                <Logo />
              </Link>
              <span className="footer-brand__rule footer-brand__rule--r" aria-hidden="true" />
            </div>
            <p>{SITE.tagline}</p>
            <ul className="socials">
              {SOCIAL.map((s) => (
                <li key={s.id}>
                  <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                    <Icon name={s.id} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer-h">Divisions</h3>
            <ul className="footer-links">
              {DIVISIONS.map((d) => (
                <li key={d.id}><Link to={divisionPath(d)}>{d.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer-h">Company</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Profile</Link></li>
              <li><Link to="/our-work">How we do</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Get a quote</Link></li>
              {/* TODO (open item 5): Careers page or email */}
              <li><a href={`${mailLink()}?subject=Careers`}>Careers</a></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-h">Visit or call</h3>
            <ul className="footer-links footer-links--contact">
              <li>
                <Icon name="pin" size={18} />{' '}
                <a href={mapLink()} target="_blank" rel="noopener noreferrer">
                  {CONTACT.addressLine}, {CONTACT.addressCity}
                  <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
              <li><Icon name="phone" size={18} /> <a href={telLink()} onClick={() => logContactClick('call')}>{CONTACT.phoneDisplay}</a></li>
              <li><Icon name="mail" size={18} /> <a href={mailLink()}>{CONTACT.email}</a></li>
              <li><Icon name="clock" size={18} /> <span>{CONTACT.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <ul className="footer-legal">
            <li><Link to="/privacy">Privacy policy</Link></li>
            <li><Link to="/terms">Terms of use</Link></li>
            <li><Link to="/cookies">Cookie policy</Link></li>
            <li><button type="button" className="footer-legal__btn" onClick={openCookieSettings}>Cookie settings</button></li>
          </ul>
          <p className="footer-copy">© 1988 to {YEAR} Profile. All rights reserved.</p>
          <p className="footer-credit">
            Powered by{' '}
            <a href="https://divlynx.com" target="_blank" rel="noopener noreferrer">
              Divlynx<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
