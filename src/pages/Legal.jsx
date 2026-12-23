import { Link } from 'react-router'
import { Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'
import { LEGAL } from '../data/legal'
import { openCookieSettings } from '../lib/consent'

const ORDER = ['privacy', 'terms', 'cookies']

/** Privacy, terms and cookies: one reading layout, the three linked together. */
export default function Legal({ doc }) {
  const page = LEGAL[doc]
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <PageHero lines={page.lines} sub={`Last updated ${page.updated}.`} className="page-hero--compact" />
      <section className="section section--white legal">
        <div className="container legal__grid">
          <nav className="legal__nav" aria-label="Legal pages">
            <ul>
              {ORDER.map((k) => (
                <li key={k}>
                  <Link to={LEGAL[k].path} aria-current={k === doc ? 'page' : undefined}>
                    {LEGAL[k].title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="legal__body">
            {page.sections.map((s) => (
              <section key={s.h} className="legal__part">
                <h2>{s.h}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </section>
            ))}
            {doc === 'cookies' && (
              <button type="button" className="btn btn--outline legal__settings" onClick={openCookieSettings}>
                <span className="btn__label">Change my cookie choice</span>
              </button>
            )}
          </article>
        </div>
      </section>
    </>
  )
}
