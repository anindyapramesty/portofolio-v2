import { Link } from 'react-router-dom'
import Marquee from '../shared/Marquee'
import RevealLines from '../shared/RevealLines'

const strip = [{ text: 'Open to learn' }, { text: 'Say hello' }, { text: 'Klaten, Central Java' }]

// Pakai Lenis kalau aktif, supaya scroll ke atasnya halus
const scrollToTop = () => {
  if (window.lenis) window.lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-black text-white">
      <Marquee items={strip} dark />

      <div className="grid grid-cols-[2.65fr_1.5fr_1fr_1fr] gap-32 px-(--pad) pt-54 pb-60 fs-14/11 max-md:grid-cols-[1fr_1fr]">
        <p className="font-serif fs-28 leading-[1.2] max-md:col-span-full">
          Building clean websites
          <br />
          <em className="text-[#d98b82]">that are easy to use.</em>
        </p>

        <div className="flex flex-col gap-9">
          <p className="mb-6 mono text-muted">Contact</p>
          <a href="mailto:anindyapramesty3@gmail.com">anindyapramesty3@gmail.com</a>
          <p className="text-muted">Klaten, Central Java</p>
        </div>

        <div className="flex flex-col gap-9">
          <p className="mb-6 mono text-muted">Elsewhere</p>
          <a href="https://github.com/anindyapramesty" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.instagram.com/anindytrys/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>

        <div className="flex flex-col gap-9">
          <p className="mb-6 mono text-muted">Pages</p>
          <Link to="/">Home</Link>
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      {/* Nama besar: tiap huruf naik bergantian saat terlihat */}
      <RevealLines
        as="h2"
        className="px-(--pad) font-serif fs-[152.6] leading-none font-normal tracking-[-0.01em] whitespace-nowrap max-lg:text-[10.6vw]"
        inline
        stagger={0.04}
        amount={0.6}
      >
        {'Anindya Pramesty'.split('').map((char) => (char === ' ' ? '\u00A0' : char))}
      </RevealLines>

      <div className="mt-25 flex justify-between gap-16 border-t border-night px-(--pad) pt-18 pb-26 mono text-muted max-md:flex-col">
        <span>© {new Date().getFullYear()} Anindya Pramesty — Web Developer</span>
        <span>Portfolio — Anindya</span>
        <button
          className="font-mono fs-10/9 tracking-[0.08em] text-white uppercase"
          onClick={scrollToTop}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
