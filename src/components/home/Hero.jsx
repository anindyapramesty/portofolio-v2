import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Marquee from '../Marquee'
import { ease } from '../animation/ease'
import './Hero.css'

const TITLE = 'Portfolio'.split('')

// Animasi muncul saat halaman pertama dibuka
const fadeIn = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export default function Hero({ image, skills }) {
  const sectionRef = useRef(null)
  const photoRef = useRef(null)
  const coverScale = useRef(3) // seberapa besar foto harus membesar agar memenuhi layar

  useEffect(() => {
    const measure = () => {
      const el = photoRef.current
      if (!el) return
      coverScale.current =
        Math.max(window.innerWidth / el.offsetWidth, window.innerHeight / el.offsetHeight) * 1.05
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // 0 = awal section, 1 = akhir section (section setinggi 400vh, kontennya "menempel").
  // Tahap 1 (0 - 0,5): foto membesar, huruf merenggang.
  // Tahap 2 (0,67 - 1): section Statement naik menutupi hero (efek tirai).
  const { scrollYProgress: p } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Foto membesar sampai memenuhi layar
  const photoScale = useTransform(p, (v) => {
    const t = Math.min(v / 0.5, 1)
    const smooth = t * t * (3 - 2 * t)
    return 1 + (coverScale.current - 1) * smooth
  })

  // Huruf PORTFOLIO merenggang lalu menghilang
  const spacing = useTransform(p, [0, 0.4], ['-0.01em', '0.55em'])
    // Penyeimbang di kiri supaya tetap di tengah
  const spacingPad = useTransform(p, [0, 0.4], ['0em', '0.55em'])
  const titleOpacity = useTransform(p, [0.2, 0.45], [1, 0])

  // Elemen kecil menghilang lebih cepat
  const fadeOut = useTransform(p, [0, 0.15], [1, 0])
  const scriptOpacity = useTransform(p, [0, 0.25], [1, 0])
  const scriptY = useTransform(p, [0, 0.3], [0, -80])

  // Saat ditutup Statement: hero bergeser sedikit ke atas dan menggelap
  const coverY = useTransform(p, [0.67, 1], ['0vh', '-15vh'])
  const dim = useTransform(p, [0.67, 1], [0, 0.55])

  return (
    <section ref={sectionRef} className="hero">
      <motion.div className="hero__sticky" style={{ y: coverY }}>
        <motion.div className="hero__top container mono" style={{ opacity: fadeOut }}>
          <motion.p {...fadeIn(0.9)}>
            XI / Currently interning
            <br />
            From Klaten, Central Java
          </motion.p>
          <motion.p className="text-right" {...fadeIn(1)}>
            {new Date().getFullYear()}
            <br />
            Web Developer
          </motion.p>
        </motion.div>

        <div className="hero__stage">
          {/* Garis atas & bawah: memanjang dari tengah */}
          <motion.div
            className="hero__band"
            style={{ opacity: fadeOut }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
          />

          {/* Foto: terbuka dari bawah ke atas, lalu membesar saat di-scroll */}
          <motion.div ref={photoRef} className="hero__photo" style={{ scale: photoScale }}>
            <motion.img
              src={image}
              alt="Anindya Pramesty"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              transition={{ duration: 1.5, ease }}
            />
          </motion.div>

          {/* PORTFOLIO: tiap huruf naik bergantian */}
          <motion.h1
            className="hero__title"
            aria-label="Portfolio"
            style={{ letterSpacing: spacing, paddingLeft: spacingPad, opacity: titleOpacity }}
          >
            {TITLE.map((char, i) => (
              <span key={i} className="hero__char" aria-hidden="true">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.1, delay: 0.4 + i * 0.05, ease }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Tanda tangan: "ditulis" dari kiri ke kanan */}
          <motion.div className="hero__script" style={{ opacity: scriptOpacity, y: scriptY }}>
            <motion.span
              initial={{ clipPath: 'inset(-30% 100% -30% -10%)' }}
              animate={{ clipPath: 'inset(-30% -10% -30% -10%)' }}
              transition={{ duration: 1.8, delay: 1.1, ease: 'easeInOut' }}
            >
              Anindya Pramesty
            </motion.span>
          </motion.div>

          <motion.div className="hero__role" style={{ opacity: fadeOut }}>
            <motion.span {...fadeIn(1.3)}>Web Developer</motion.span>
          </motion.div>
        </div>

        <motion.div className="hero__bottom container mono" style={{ opacity: fadeOut }}>
          <motion.a href="#statement" className="text-red" {...fadeIn(1.2)}>
            Scroll <span className="hero__arrow">↓</span>
          </motion.a>
          <motion.p className="text-right" {...fadeIn(1.3)}>
            Building clean websites —
            <br />
            that are easy to use.
            <br />
            <span className="hero__muted">Klaten, Central Java</span>
          </motion.p>
        </motion.div>

        <motion.div style={{ opacity: fadeOut }}>
          <motion.div {...fadeIn(1.4)}>
            <Marquee items={skills} />
          </motion.div>
        </motion.div>

        {/* Lapisan gelap yang muncul saat hero tertutup Statement */}
        <motion.div className="hero__dim" style={{ opacity: dim }} />
      </motion.div>
    </section>
  )
}