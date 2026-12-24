import { Link } from 'react-router'
import Sketch from '../components/ui/Sketch'
import { PageHero } from '../components/sections/Blocks'
import { Breadcrumb, Button, Reveal, Section, Seo } from '../components/ui/UI'
import { TEAM } from '../data/site'
import { DIVISIONS, divisionPath } from '../data/divisions'

/* One person on the chart: a white card with a place for the photograph,
   the role and, until the client sends them, a placeholder name. */
function Person({ role, note, icon, to, lead = false, delay = 0 }) {
  const body = (
    <>
      <span className="org-card__face" aria-hidden="true">
        {icon ? <Sketch name={icon} size={30} /> : <span className="org-card__initial">P</span>}
      </span>
      <span className="org-card__text">
        <span className="org-card__role">{role}</span>
        <span className="org-card__name">Name to be confirmed</span>
        {note && <span className="org-card__note">{note}</span>}
      </span>
    </>
  )
  return (
    <Reveal as="li" delay={delay} className={`org-card ${lead ? 'org-card--lead' : ''}`}>
      {to ? (
        <Link to={to} className="org-card__inner is-link">
          {body}
        </Link>
      ) : (
        <div className="org-card__inner">{body}</div>
      )}
    </Reveal>
  )
}

export default function Team() {
  return (
    <>
      <Seo
        title="Meet the team"
        path="/team"
        description="How Profile is organised: one chief executive, a shared office for operations, client service and finance, and a head for each of its five divisions."
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Meet the team' }]} />
      <PageHero
        lines={['Meet the team.']}
        sub="One company, one office behind every job, and a specialist head for each of our five divisions."
        className="page-hero--compact"
      />

      <Section tone="white" className="org" aria-label="Organogram">
        {/* Three tiers joined by lines: the lead, the shared office, the divisions. */}
        <ol className="org__tier org__tier--lead">
          <Person role={TEAM.lead.role} note={TEAM.lead.note} lead />
        </ol>

        <div className="org__label">
          <span>The shared office</span>
        </div>
        <ol className="org__tier org__tier--office">
          {TEAM.office.map((p, i) => (
            <Person key={p.role} role={p.role} note={p.note} delay={80 + i * 60} />
          ))}
        </ol>

        <div className="org__label">
          <span>The five divisions</span>
        </div>
        <ol className="org__tier org__tier--divs">
          {DIVISIONS.map((d, i) => (
            <Person key={d.id} role={TEAM.divisionRole(d)} icon={d.icon} to={divisionPath(d)} delay={160 + i * 60} />
          ))}
        </ol>

        <Reveal as="p" className="org__foot">
          Want to talk to someone on the team? <Button to="/contact" variant="primary" icon="arrow">Get in touch</Button>
        </Reveal>
      </Section>
    </>
  )
}
