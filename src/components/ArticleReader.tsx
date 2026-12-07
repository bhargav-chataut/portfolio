import { useEffect, useRef, useState } from 'react'
import { articles, articleDate, articleHref } from '../data/articles'
import './reader.css'
const bodies = import.meta.glob('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
})
export default function ArticleReader({
  slug,
  section,
}: {
  slug: string
  section?: string
}) {
  const article = articles.find((item) => item.slug === slug)
  const [body, setBody] = useState('')
  const [error, setError] = useState(false)
  const [progress, setProgress] = useState(0)
  const [contents, setContents] = useState<{ id: string; title: string }[]>([])
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    let cancelled = false
    setBody('')
    setError(false)
    setContents([])
    document.title = article
      ? `${article.title} — Bhargav Chataut`
      : 'Article not found — Bhargav Chataut'
    window.scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
    if (article)
      bodies[`../content/articles/${article.slug}.md`]?.()
        .then((raw) => {
          if (cancelled) return
          // Only checked-in HTML, sanitized by scripts/import-medium.py, is rendered.
          const doc = new DOMParser().parseFromString(
            String(raw).replaceAll('__BASE_URL__', import.meta.env.BASE_URL),
            'text/html',
          )
          const headings = [...doc.querySelectorAll('h2,h3,h4')].map(
            (heading, i) => {
              const id = `section-${i + 1}`
              heading.id = id
              return { id, title: heading.textContent || '' }
            },
          )
          setContents(headings)
          setBody(doc.body.innerHTML)
        })
        .catch(() => {
          if (!cancelled) setError(true)
        })
    return () => {
      cancelled = true
      document.title = 'Bhargav Chataut'
    }
  }, [article])
  useEffect(() => {
    if (body && section)
      document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
  }, [body, section])
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - innerHeight
      setProgress(
        total > 0 ? Math.min(100, Math.max(0, (scrollY / total) * 100)) : 100,
      )
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [body])
  if (!article)
    return (
      <main className="reader-missing shell">
        <h1 ref={title} tabIndex={-1}>
          This article isn’t here.
        </h1>
        <a className="inline-link" href="#writing">
          Return to writing
        </a>
      </main>
    )
  const next = articles[(articles.indexOf(article) + 1) % articles.length]
  return (
    <main className="reader">
      <div
        className="reading-progress"
        aria-hidden="true"
        style={{ width: `${progress}%` }}
      />
      <header className="article-header shell">
        <a className="reader-back" href="#writing">
          Back to writing
        </a>
        <p className="eyebrow">
          Field notes /{' '}
          {article.tags.slice(0, 2).join(' · ') || 'Ideas & implementation'}
        </p>
        <h1 ref={title} tabIndex={-1}>
          {article.title}
        </h1>
        <div className="article-byline">
          <span>Bhargav Chataut</span>
          <time dateTime={article.published}>
            {articleDate(article.published)}
          </time>
          <span>{article.minutes} min read</span>
        </div>
        <a
          className="article-original"
          href={article.originalUrl}
          target="_blank"
          rel="noreferrer"
        >
          Originally published on Medium
        </a>
      </header>
      <div className="article-layout shell">
        <aside className="article-contents">
          <details open>
            <summary>In this article</summary>
            <nav aria-label="Table of contents">
              {contents.map((item) => (
                <a key={item.id} href={`${articleHref(slug)}/${item.id}`}>
                  {item.title}
                </a>
              ))}
            </nav>
          </details>
        </aside>
        <div className="article-column">
          {error ? (
            <p role="alert">
              This article couldn’t load.{' '}
              <a href={article.originalUrl}>Read the original on Medium</a>.
            </p>
          ) : body ? (
            <article
              className="article-body"
              aria-label={article.title}
              dangerouslySetInnerHTML={{ __html: body }}
            />
          ) : (
            <p role="status">Opening the article…</p>
          )}
          <footer className="article-end">
            <span className="end-mark" aria-hidden="true">
              ◇
            </span>
            <p>Thank you for reading.</p>
            <a
              className="inline-link"
              href={article.originalUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read or respond on Medium
            </a>
          </footer>
          <a className="next-article" href={articleHref(next.slug)}>
            <span className="eyebrow">Continue reading</span>
            <h2>{next.title}</h2>
            <span>{next.minutes} min read</span>
          </a>
        </div>
      </div>
      <footer className="reader-footer shell">
        <a href="#writing">All writing</a>
        <span>Bhargav Chataut</span>
        <a href="#top">Back to portfolio</a>
      </footer>
    </main>
  )
}
