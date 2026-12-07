import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  PenLine,
} from 'lucide-react'
import { MotionConfig, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Landscape } from './components/Landscape'
import { Research } from './components/Research'
import { articles, articleDate, articleHref } from './data/articles'
import ResumeViewer from './components/resume/ResumeViewer'
import './components/reader.css'
const ArticleReader = lazy(() => import('./components/ArticleReader'))
const Laboratory = lazy(() => import('./components/lab/Laboratory'))
import { Nav } from './components/Nav'
import { ProjectCard } from './components/ProjectCard'
import { WritingCard } from './components/WritingCard'
import { ExperienceItem } from './components/ExperienceItem'
import { SectionHeading } from './components/SectionHeading'
import { ContactForm } from './components/ContactForm'
import { experience, projects } from './data/content'
import { liveProjects, liveWriting } from './data/liveContent'

const GITHUB_USER = 'bhargav-chataut'
const MEDIUM_USER = 'bhargavchataut101'

function PortfolioHome({ onResume }: { onResume: () => void }) {
  const [labOpen, setLabOpen] = useState(false)
  const displayProjects = projects.map((project) => {
    const synced = (
      liveProjects as readonly { href: string; live?: string; demo?: string }[]
    ).find((item) => item.href === project.href)
    return {
      ...project,
      live: project.live || synced?.live,
      demo: project.demo || synced?.demo,
    }
  })
  const displayWriting = articles.slice(0, 3)
  const newWriting = (
    liveWriting as readonly { title: string; meta: string; href: string }[]
  ).filter(
    (item) =>
      !articles.some(
        (article) => item.href.split('?')[0] === article.originalUrl,
      ),
  )
  useEffect(() => {
    const hash = location.hash.slice(1)
    if (hash && !hash.startsWith('/'))
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' }),
      )
  }, [])

  return (
    <div id="top">
      <main>
        <section className="hero shell">
          <motion.div
            className="hero-main"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="eyebrow">AI/ML Engineer</p>
            <h1>
              Bhargav
              <br />
              Chataut
            </h1>
            <p className="hero-statement">
              Exploring how intelligent systems
              <br className="desktop-break" /> <em>learn, imagine, and act.</em>
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#work">
                Explore my work <ArrowDown size={16} />
              </a>
              <a className="text-btn" href="#contact">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-socials">
              <a
                href="https://github.com/bhargav-chataut"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/bhargav-chataut/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://medium.com/@bhargavchataut101"
                target="_blank"
                rel="noreferrer"
              >
                Medium
              </a>
              <button className="resume-link" onClick={onResume}>
                Résumé
              </button>
            </div>
          </motion.div>
          <Landscape />
        </section>
        <section className="currently shell" aria-label="Currently">
          <motion.aside
            className="now-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <span className="now-label">Currently</span>
            <h2>
              Reimplementing
              <br />
              <em>World Models</em>
            </h2>
            <p>
              I’m reimplementing Ha & Schmidhuber’s 2018{' '}
              <strong>World Models</strong> paper from scratch, working through
              the VAE, MDN-RNN, and controller to understand the architecture
              through implementation and experimentation.
            </p>
            <div className="now-links">
              <a
                href="https://github.com/bhargav-chataut/world_model_2018"
                target="_blank"
                rel="noreferrer"
              >
                View the repo <Github size={15} />
              </a>
              <a
                href="https://arxiv.org/abs/1803.10122"
                target="_blank"
                rel="noreferrer"
              >
                Read the paper <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.aside>
        </section>

        <section className="section shell" id="work">
          <SectionHeading title="Selected work" />
          <div className="projects-grid">
            {displayProjects.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </div>
          <a
            className="inline-link"
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub profile <ArrowUpRight size={16} />
          </a>
        </section>

        <section className="section shell" id="experience">
          <SectionHeading title="Professional experience" />
          <div className="experience-list">
            {experience.map((item) => (
              <ExperienceItem key={item.org} {...item} />
            ))}
          </div>
        </section>

        <Research />

        <section className="section soft-section" id="writing">
          <div className="shell">
            <SectionHeading title="Writing" />
            <div className="writing-list">
              {displayWriting.map((article) => (
                <WritingCard
                  key={article.slug}
                  title={article.title}
                  meta={`${articleDate(article.published)} · ${article.minutes} min read`}
                  href={articleHref(article.slug)}
                  image={article.image}
                />
              ))}
            </div>
            <details className="writing-archive">
              <summary>Explore all {articles.length} articles</summary>
              <div className="writing-list">
                {articles.slice(3).map((article) => (
                  <WritingCard
                    key={article.slug}
                    title={article.title}
                    meta={`${articleDate(article.published)} · ${article.minutes} min read`}
                    href={articleHref(article.slug)}
                    image={article.image}
                  />
                ))}
              </div>
            </details>
            {newWriting.length > 0 && (
              <div className="writing-integrations">
                <span className="mini-label">New on Medium</span>
                {newWriting.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            )}
            <a
              className="inline-link"
              href={`https://medium.com/@${MEDIUM_USER}`}
              target="_blank"
              rel="noreferrer"
            >
              View all posts on Medium <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="section soft-section" id="about">
          <div className="shell about-grid">
            <div className="about-person">
              <img
                className="about-portrait"
                src={`${import.meta.env.BASE_URL}portrait/bhargav-chataut.jpg`}
                alt="Bhargav Chataut standing in front of a brick wall"
                loading="lazy"
              />
              <div className="campus-involvement">
                <h3>On campus</h3>
                <p>
                  F.L.I.G.H.T. Ambassador and Badminton Club Treasurer at the
                  University of Southern Mississippi.
                </p>
              </div>
            </div>
            <div className="about-details">
              <SectionHeading title="A little about me" />
              <p className="about-copy">
                I’m a Computer Science student at the University of Southern
                Mississippi focused on machine learning, world models, and
                software engineering. I’m especially interested in how
                intelligent systems learn useful representations of the
                world—and how those ideas translate into working systems.
              </p>
              <p className="about-copy">
                I learn best by implementing ideas from first principles,
                testing them carefully, and documenting what I learn. My work
                spans deep learning, retrieval systems, computer vision, and
                full-stack software, with an increasing focus on world-model
                research and embodied AI.
              </p>
              <div className="skills-card">
                <h3>Tools I work with</h3>
                <div className="skill-cloud">
                  {[
                    'Python',
                    'PyTorch',
                    'scikit-learn',
                    'FastAPI',
                    'React',
                    'TypeScript',
                    'SQL',
                    'Docker',
                    'Azure',
                    'Streamlit',
                    'OpenCV',
                    'Git',
                  ].map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact shell" id="contact">
          <div className="contact-intro">
            <p className="eyebrow">Contact</p>
            <h2>Let’s connect</h2>
            <p>
              I’m always interested in thoughtful conversations about AI/ML,
              research, software, and opportunities to build useful systems.
            </p>
            <a
              className="contact-email"
              href="mailto:bhargavchataut.bc@gmail.com"
            >
              <Mail size={17} /> bhargavchataut.bc@gmail.com
            </a>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="footer shell">
        <span>© 2026 Bhargav Chataut</span>
        <div className="footer-socials">
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bhargav-chataut/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href={`https://medium.com/@${MEDIUM_USER}`}
            target="_blank"
            rel="noreferrer"
          >
            <PenLine size={16} /> Medium
          </a>
        </div>
        <button
          className="lab-key"
          aria-label="Open hidden laboratory"
          onClick={() => setLabOpen(true)}
        >
          ◇
        </button>
      </footer>
      {labOpen && (
        <Suspense
          fallback={
            <div className="lab-loading" role="status">
              Opening the laboratory…
            </div>
          }
        >
          <Laboratory onClose={() => setLabOpen(false)} />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  const [hash, setHash] = useState(() => location.hash)
  const [resumeOpen, setResumeOpen] = useState(false)
  useEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const route = hash.match(/^#\/writing\/([^/]+)(?:\/([^/]+))?$/)
  return (
    <MotionConfig reducedMotion="user">
      <Nav onResume={() => setResumeOpen(true)} />
      <Suspense
        fallback={
          <main className="shell reader-missing" role="status">
            Opening the article…
          </main>
        }
      >
        {route ? (
          <ArticleReader slug={route[1]} section={route[2]} />
        ) : (
          <PortfolioHome onResume={() => setResumeOpen(true)} />
        )}
      </Suspense>
      {resumeOpen && <ResumeViewer onClose={() => setResumeOpen(false)} />}
    </MotionConfig>
  )
}
