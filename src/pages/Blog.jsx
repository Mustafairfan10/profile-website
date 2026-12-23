import { useState } from 'react'
import { Link } from 'react-router'
import { Reveal, Section, Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'
import Icon from '../components/ui/Icon'
import { POSTS, formatDate, postPath, readingTime } from '../data/blog'
import { DIVISIONS, divisionById } from '../data/divisions'
import { imageSrc, imageSrcSet } from '../lib/images'

/** The journal: practical notes from the five divisions, newest first. */
export default function Blog() {
  const [filter, setFilter] = useState('all')
  const posts = filter === 'all' ? POSTS : POSTS.filter((p) => p.division === filter)
  const [lead, ...rest] = posts
  const used = new Set(POSTS.map((p) => p.division))

  return (
    <>
      <Seo
        title="Blog"
        path="/blog"
        description="Practical notes from Profile's print, facilities, interiors, merchandise and events teams in Islamabad."
      />
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        lines={['Notes from the studio.']}
        sub="Practical advice from our five teams, on print, buildings, spaces, gifts and events."
        className="page-hero--compact"
      />

      <Section tone="white" className="journal">
        <div className="filter" role="group" aria-label="Filter by division">
          <button type="button" className={`filter__btn ${filter === 'all' ? 'is-on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All
          </button>
          {DIVISIONS.filter((d) => used.has(d.id)).map((d) => (
            <button
              type="button"
              key={d.id}
              className={`filter__btn ${filter === d.id ? 'is-on' : ''}`}
              aria-pressed={filter === d.id}
              onClick={() => setFilter(d.id)}
            >
              {d.label}
            </button>
          ))}
        </div>

        {lead && (
          <Reveal as="article" className="journal__lead" key={lead.slug}>
            <Link to={postPath(lead)} className="journal__lead-link">
              <span className="journal__media">
                <img src={imageSrc(lead.image)} srcSet={imageSrcSet(lead.image)} sizes="(max-width: 900px) 100vw, 60vw" alt="" decoding="async" />
              </span>
              <span className="journal__lead-body">
                <h2 className="journal__lead-title">{lead.title}</h2>
                <PostMeta post={lead} />
                <p className="journal__excerpt">{lead.excerpt}</p>
                <span className="journal__more">
                  Read the article
                  <Icon name="arrow" size={14} />
                </span>
              </span>
            </Link>
          </Reveal>
        )}

        {rest.length > 0 && (
          <ul className="journal__grid">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 90} className="journal__card">
                <Link to={postPath(p)} className="journal__card-link">
                  <span className="journal__media">
                    <img src={imageSrc(`${p.image}-sm`)} alt="" loading="lazy" decoding="async" width="720" height="480" />
                  </span>
                  <h3 className="journal__card-title">{p.title}</h3>
                  <PostMeta post={p} />
                  <p className="journal__excerpt">{p.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </Section>
    </>
  )
}

function PostMeta({ post }) {
  return (
    <span className="post-meta">
      <span className="post-meta__div">{divisionById(post.division)?.label}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{readingTime(post)} min read</span>
    </span>
  )
}
