import { Link } from 'react-router-dom'
import Marquee from './Marquee'
import RevealLines from './animation/RevealLines'
import './Footer.css'

const strip = [
  { text: 'Open to learn' },
  { text: 'Say hello' },
  { text: 'Klaten, Central Java' },
]

// Pakai Lenis kalau aktif, supaya scroll ke atasnya halus
const scrollToTop = () => {
  if (window.lenis) window.lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee items={strip} dark />

      <div className="footer__grid container">
        <p className="footer__tagline">
          Building clean websites
          <br />
          <em>that are easy to use.</em>
        </p>

        <div>
          <p className="mono footer__label">Contact</p>
          <a href="mailto:anindyapramesty3@gmail.com">anindyapramesty3@gmail.com</a>
          <p className="footer__muted">Klaten, Central Java</p>
        </div>

        <div>
          <p className="mono footer__label">Elsewhere</p>
          <a href="https://github.com/anindyapramesty" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.instagram.com/anindytrys/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>

        <div>
          <p className="mono footer__label">Pages</p>
          <Link to="/">Home</Link>
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      {/* Nama besar: tiap huruf naik bergantian saat terlihat */}
      <RevealLines as="h2" className="footer__name container" inline stagger={0.04} amount={0.6}>
        {'Anindya Pramesty'.split('').map((char) => (char === ' ' ? '\u00A0' : char))}
      </RevealLines>

      <div className="footer__bottom container mono">
        <span>© {new Date().getFullYear()} Anindya Pramesty — Web Developer</span>
        <span>Portfolio — Anindya</span>
        <button onClick={scrollToTop}>Back to top ↑</button>
      </div>
    </footer>
  )
}