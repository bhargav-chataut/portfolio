import { BookOpen } from 'lucide-react'
export function WritingCard({
  title,
  meta,
  href,
  image,
}: {
  title: string
  meta: string
  href: string
  image?: string | null
}) {
  const external = href.startsWith('https://')
  return (
    <a
      className={`writing-card${image ? ' has-image' : ''}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {image && (
        <img
          className="writing-thumbnail"
          src={`${import.meta.env.BASE_URL}${image}`}
          alt=""
          loading="lazy"
        />
      )}
      <div>
        <h3>{title}</h3>
        <p>{meta}</p>
      </div>
      <BookOpen size={19} aria-hidden="true" />
    </a>
  )
}
