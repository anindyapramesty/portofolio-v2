import { Link } from 'react-router-dom'
import Marquee from '../shared/Marquee'
import RevealLines from '../shared/RevealLines'
import useLang from '../../hooks/useLang'



// Pakai Lenis kalau aktif, supaya scroll ke atasnya halus
const scrollToTop = () => {
  if (window.lenis) window.lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  const { t } = useLang()
  const strip = [
    { text: t('Open to learn', 'Siap belajar') },
    { text: 'Say hello' },
    { text: t('Klaten, Central Java', 'Klaten, Jawa Tengah') },
  ]

  return (
    <footer className="overflow-hidden bg-black text-white">
      <Marquee items={strip} dark />

      <div className="grid grid-cols-[2.65fr_1.5fr_1fr_1fr] gap-32 px-(--pad) pt-54 pb-60 fs-14/11 max-md:grid-cols-[1fr_1fr]">
        <p className="font-serif fs-28 leading-[1.2] max-md:col-span-full">
          {t('Building clean websites', 'Membangun website rapi')}
          <br />
          <em className="text-[#d98b82]">{t('that are easy to use.', 'yang mudah digunakan.')}</em>
        </p>

        <div className="flex flex-col gap-9 max-md:gap-0 max-md:[&>a]:py-7">
          <p className="mb-6 mono text-muted">{t('Contact', 'Kontak')}</p>
          <a href="mailto:anindyapramesty3@gmail.com">anindyapramesty3@gmail.com</a>
          <p className="text-muted">{t('Klaten, Central Java', 'Klaten, Jawa Tengah')}</p>
        </div>

        <div className="flex flex-col gap-9 max-md:gap-0 max-md:[&>a]:py-7">
          <p className="mb-6 mono text-muted">{t('Elsewhere', 'Lainnya')}</p>
          <a href="https://github.com/anindyapramesty" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.instagram.com/anindytrys/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>

        <div className="flex flex-col gap-9 max-md:gap-0 max-md:[&>a]:py-7">
          <p className="mb-6 mono text-muted">{t('Pages', 'Halaman')}</p>
          <Link to="/">{t('Home', 'Beranda')}</Link>
          <Link to="/work">{t('Work', 'Karya')}</Link>
          <Link to="/about">{t('About', 'Tentang')}</Link>
          <Link to="/contact">{t('Contact', 'Kontak')}</Link>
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
          className="font-mono fs-10/9 tracking-[0.08em] text-white uppercase max-md:self-start max-md:py-10"
          onClick={scrollToTop}
        >
          {t('Back to top ↑', 'Kembali ke atas ↑')}
        </button>
      </div>
    </footer>
  )
}
