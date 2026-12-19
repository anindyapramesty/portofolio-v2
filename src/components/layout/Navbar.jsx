import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ease } from '../../utils/ease'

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
      className={`sticky top-0 z-50 grid h-(--nav-h) grid-cols-[1fr_auto_1fr] items-center px-(--pad) pb-5 transition-[background-color,box-shadow] duration-400 max-md:grid-cols-[1fr_auto] ${
        scrolled ? 'bg-white shadow-[0_1px_0_var(--color-line)]' : 'bg-transparent max-md:bg-white'
      }`}
      initial={{ y: '-100%' }}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.6, ease }}
    >
      <nav
        className={`flex gap-29 max-lg:gap-16 max-md:absolute max-md:inset-x-0 max-md:top-full max-md:flex-col max-md:gap-16 max-md:border-b max-md:border-line max-md:bg-white max-md:px-(--pad) max-md:py-24 ${open ? 'max-md:flex' : 'max-md:hidden'}`}
      >
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) =>
              `border-b pb-2 mono font-sans fs-11/9 font-semibold tracking-wider ${isActive ? 'border-current' : 'border-transparent'}`
            }
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <Link
        to="/"
        className="font-serif fs-19 tracking-[0.22em] uppercase max-lg:fs-15 max-md:row-1 max-md:fs-14"
      >
        Anindya Pramesty
      </Link>

      <div className="flex items-center gap-24 justify-self-end">
        <a
          href="/cv-anindya.pdf"
          target="_blank"
          rel="noreferrer"
          className="mono font-sans fs-11/9 font-semibold tracking-wider"
        >
          Resume
        </a>
        <button
          className="hidden w-23 flex-col gap-6 max-md:flex"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="h-px bg-current" />
          <span className="h-px bg-current" />
        </button>
      </div>
    </motion.header>
  )
}
