import { Link, useParams } from 'react-router'
import { ArrowLink, Breadcrumb, Button, JsonLd, Section, Seo } from '../components/ui/UI'
import { POSTS, formatDate, postBySlug, postPath, readingTime } from '../data/blog'
import { divisionById, divisionPath } from '../data/divisions'
import { SITE } from '../data/site'
import { imageSrc, imageSrcSet } from '../lib/images'
import NotFound from './NotFound'

/** One article: set like a page of a journal, then the way on. */
export default function BlogPost() {
  const { slug } = useParams()
  const post = postBySlug(slug)
  if (!post) return <NotFound />
  const d = divisionById(post.division)
  const more = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (b.division === post.division) - (a.division === post.division))
    .slice(0, 3)

  return (
    <>
      <Seo title={post.title} path={postPath(post)} description={post.excerpt} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.date,
          description: post.excerpt,
          image: SITE.url + imageSrc(post.image),
          author: { '@type': 'Organization', name: SITE.name },
          publisher: { '@type': 'Organization', name: SITE.name },
          mainEntityOfPage: SITE.url + postPath(post),
        }}
      />

      <article className="post">
        <header className="post__head container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.title }]} />
          <p className="post-meta">
            <Link to={divisionPath(d)} className="post-meta__div">{d.label}</Link>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingTime(post)} min read</span>
          </p>
          <h1 className="post__title">{post.title}</h1>
          <p className="post__lede">{post.excerpt}</p>
        </header>

        <figure className="post__figure container">
          <img src={imageSrc(post.image)} srcSet={imageSrcSet(post.image)} sizes="(max-width: 1320px) 100vw, 1240px" alt="" fetchPriority="high" decoding="async" />
        </figure>

        <div className="post__body container">
          {post.body.map((b, i) =>
            b.h ? (
              <h2 key={i}>{b.h}</h2>
            ) : b.list ? (
              <ul key={i}>
                {b.list.map((li) => <li key={li}>{li}</li>)}
              </ul>
            ) : (
              <p key={i}>{b.p}</p>
            ),
          )}

          <aside className="post__cta">
            <p className="post__cta-title">Talk to our {d.label.toLowerCase()} team</p>
            <p>{d.consultText}</p>
            <div className="post__cta-actions">
              <Button to={`${divisionPath(d)}#enquire`} variant="primary" icon="arrow">{d.quoteLabel}</Button>
              <ArrowLink to={divisionPath(d)}>About the division</ArrowLink>
            </div>
          </aside>
        </div>
      </article>

      <Section tone="paper" className="post-more">
        <header className="post-more__head">
          <h2 className="h2">More from the blog</h2>
          <ArrowLink to="/blog">All articles</ArrowLink>
        </header>
        <ul className="journal__grid">
          {more.map((p) => (
            <li key={p.slug} className="journal__card">
              <Link to={postPath(p)} className="journal__card-link">
                <span className="journal__media">
                  <img src={imageSrc(`${p.image}-sm`)} alt="" loading="lazy" decoding="async" width="720" height="480" />
                </span>
                <h3 className="journal__card-title">{p.title}</h3>
                <span className="post-meta">
                  <span className="post-meta__div">{divisionById(p.division)?.label}</span>
                  <span>{readingTime(p)} min read</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
