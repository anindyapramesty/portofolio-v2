import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ease } from './animation/ease'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  // Scroll ke bawah: navbar sembunyi. Scroll ke atas: navbar muncul lagi.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 150 && !open)
    setScrolled(y > 10)
  })

  return (
    <motion.header
      className={`navbar container ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: '-100%' }}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.6, ease }}
    >
      <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className="mono"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/" className="navbar__brand">
        Anindya Pramesty
      </Link>

      <div className="navbar__right">
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="mono">
          Resume
        </a>
        <button
          className="navbar__burger"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  )
}