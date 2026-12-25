import { Github, Play, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export type Project = {
  name: string
  repo: string
  blurb: string
  href: string
  live?: string
  demo?: string
  image: string
  imageAlt: string
  caption: string
  secondaryImage?: string
  secondaryAlt?: string
  secondaryCaption?: string
  status?: string
}

function videoId(url?: string) {
  if (!url) return null
  try {
    const parsed = new URL(url)
    const id = parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1)
      : ['www.youtube.com','youtube.com'].includes(parsed.hostname) ? parsed.searchParams.get('v') : null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch { return null }
}
export function ProjectCard({ project }: { project: Project }) {
  const [playing, setPlaying] = useState(false)
  const id = videoId(project.demo)
  const src = /^https:\/\//.test(project.image) ? project.image : `${import.meta.env.BASE_URL}${project.image}`
  return (
    <article className="project-card project-compact curated-card" aria-labelledby={`project-${project.repo}`}>
      <figure className="project-figure">
        {playing && id ? (
          <div className="project-media project-video">
            <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={`${project.name} demo`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            <button className="video-close" onClick={() => setPlaying(false)} aria-label="Close demo">×</button>
          </div>
        ) : id ? (
          <button type="button" className="project-media demo-poster" onClick={() => setPlaying(true)} aria-label={`Play ${project.name} demo`}>
            <img src={src} alt={project.imageAlt} loading="lazy" decoding="async" />
            <span className="play-bubble"><Play size={21} fill="currentColor" /></span>
          </button>
        ) : (
          <a className="project-media" href={project.live || src} target="_blank" rel="noreferrer" aria-label={project.live ? `Open ${project.name} live demo` : `View ${project.name} screenshot`}>
            <img src={src} alt={project.imageAlt} loading="lazy" decoding="async" />
            {project.live && <span className="live-bubble"><ExternalLink size={17} /></span>}
          </a>
        )}
      </figure>
      <div className="project-content">
        <h3 id={`project-${project.repo}`}>{project.name}</h3>
        <p>{project.blurb}</p>
        <div className="project-links">
          <a href={project.href} target="_blank" rel="noreferrer"><Github size={16} /> Repository</a>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><Play size={15} /> Watch demo</a>}
        </div>
      </div>
    </article>
  )
}
