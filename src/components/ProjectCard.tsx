import { Github, Play, ExternalLink } from 'lucide-react'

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

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a href={project.href} target="_blank" rel="noreferrer">
        <Github size={17} /> Repository
      </a>
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer">
          <ExternalLink size={16} /> Live app
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer">
          <Play size={16} /> Watch demo
        </a>
      )}
    </div>
  )
}
function ProjectFigure({
  image,
  alt,
  caption,
  className = '',
}: {
  image: string
  alt: string
  caption: string
  className?: string
}) {
  const src = `${import.meta.env.BASE_URL}${image}`
  return (
    <figure className={`project-figure ${className}`}>
      <a
        className="project-media"
        href={src}
        target="_blank"
        rel="noreferrer"
        aria-label={`View full image: ${alt}`}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
export function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  if (index === 0)
    return (
      <article
        className="project-card project-world"
        aria-labelledby="world-models-title"
      >
        <header className="world-heading">
          <div>
            <h3 id="world-models-title">{project.name}</h3>
            <p className="world-subtitle">
              Learning to see before learning to predict.
            </p>
          </div>
          <div>
            <p>{project.blurb}</p>
            <ProjectLinks project={project} />
          </div>
        </header>
        <div className="world-gallery">
          <ProjectFigure
            image={project.image}
            alt={project.imageAlt}
            caption={project.caption}
          />
          <ProjectFigure
            image={project.secondaryImage!}
            alt={project.secondaryAlt!}
            caption={project.secondaryCaption!}
          />
        </div>
        <p className="project-status">{project.status}</p>
      </article>
    )
  return (
    <article
      className={`project-card ${index < 3 ? 'project-feature' : 'project-compact'} ${index === 2 ? 'project-reverse' : ''}`}
      aria-labelledby={`project-${project.repo}`}
    >
      <ProjectFigure
        image={project.image}
        alt={project.imageAlt}
        caption={project.caption}
      />
      <div className="project-content">
        <h3 id={`project-${project.repo}`}>{project.name}</h3>
        <p>{project.blurb}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
