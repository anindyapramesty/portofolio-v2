import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ease } from '../../utils/ease'
import useLang from '../../hooks/useLang'

const links = [
  { to: '/', label: ['Home', 'Beranda'] },
  { to: '/about', label: ['About', 'Tentang'] },
  { to: '/work', label: ['Work', 'Karya'] },
  { to: '/contact', label: ['Contact', 'Kontak'] },
]

export default function Navbar() {
  const { lang, toggle, t } = useLang()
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
              `border-b pb-2 mono font-sans fs-11/9 font-semibold tracking-wider ${isActive ? 'border-current' : 'border-transparent'} max-md:self-start max-md:fs-13`
            }
            onClick={() => setOpen(false)}
          >
            {t(...l.label)}
          </NavLink>
        ))}
      </nav>

      <Link
        to="/"
        className="font-serif fs-19 tracking-[0.22em] uppercase max-lg:fs-15 max-md:row-1 max-md:fs-14 max-sm:tracking-[0.14em]"
      >
        Anindya Pramesty
      </Link>

      <div className="flex items-center gap-24 justify-self-end max-md:gap-14">
        {/* Tombol bahasa. Di HP hanya bahasa tujuannya yang tampil */}
        <button
          type="button"
          className="flex gap-6 mono font-sans fs-11/9 font-semibold tracking-wider max-md:relative max-md:after:absolute max-md:after:-inset-x-7 max-md:after:-inset-y-14 max-md:after:content-['']"
          aria-label={t('Ganti ke bahasa Indonesia', 'Switch to English')}
          onClick={toggle}
        >
          <span className={lang === 'en' ? 'max-md:hidden' : 'text-muted max-md:text-black'}>EN</span>
          <span className="text-muted max-md:hidden">/</span>
          <span className={lang === 'id' ? 'max-md:hidden' : 'text-muted max-md:text-black'}>ID</span>
        </button>
        <a
          href="/cv-anindya.pdf"
          target="_blank"
          rel="noreferrer"
          className="mono font-sans fs-11/9 font-semibold tracking-wider max-md:relative max-md:after:absolute max-md:after:-inset-x-7 max-md:after:-inset-y-14 max-md:after:content-['']"
        >
          Resume
        </a>
        <button
          className="hidden w-23 flex-col gap-6 max-md:flex max-md:relative max-md:after:absolute max-md:after:-inset-x-7 max-md:after:-inset-y-18 max-md:after:content-['']"
          aria-label={t('Open menu', 'Buka menu')}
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
