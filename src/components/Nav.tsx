import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
const links = [
  { href: 'about', label: 'About' },
  { href: 'work', label: 'Projects' },
  { href: 'research', label: 'Research' },
  { href: 'writing', label: 'Writing' },
]
export function Nav({ onResume }: { onResume: () => void }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light'
        ? 'light'
        : 'dark'
    } catch {
      return 'dark'
    }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      /* Theme works without storage. */
    }
  }, [theme])
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])
  return (
    <header className="nav-wrap">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top">
          Bhargav Chataut<span className="brand-dot">.</span>
        </a>
        <div className="nav-links desktop-nav">
          {links.map((link) => (
            <a key={link.href} href={`#${link.href}`}>
              {link.label}
            </a>
          ))}
          <button className="resume-link" onClick={onResume}>
            Résumé
          </button>
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-nav" className="mobile-menu shell">
          {links.map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            className="resume-link"
            onClick={() => {
              setOpen(false)
              onResume()
            }}
          >
            Résumé
          </button>
        </div>
      )}
    </header>
  )
}
