import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useTheme } from '../theme/ThemeContext'

const LINKS = [
  { label: 'home', to: '/' },
  { label: 'projects', to: '/projects' },
  { label: 'contact', to: '/contact' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : ''
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2 text-sm font-bold">
          <span className="text-green glow-green">avinash</span>
          <span className="text-dim">@</span>
          <span className="text-cyan">dev</span>
          <span className="text-dim">:~$</span>
        </Link>

        <div className="flex items-center gap-1 text-sm">
          {LINKS.map((l) => {
            const active = l.to === '/' ? pathname === '/' : pathname.startsWith(l.to)
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded px-3 py-1.5 transition ${
                  active ? 'text-green' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span className="text-dim">./</span>
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-px bg-green"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            )
          })}
          <a
            href="/Avinash_Pathak_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="ml-2 hidden rounded border border-line px-3 py-1.5 text-green transition hover:bg-green/10 sm:inline"
          >
            resume.pdf
          </a>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
            className="ml-1 grid h-8 w-8 place-items-center rounded border border-line text-sm text-amber transition hover:bg-amber/10"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </nav>
    </motion.header>
  )
}
