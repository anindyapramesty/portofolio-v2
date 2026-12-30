import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Marquee from '../shared/Marquee'
import { ease } from '../../utils/ease'
import useLang from '../../hooks/useLang'

const TITLE = 'Portfolio'.split('')

// Animasi muncul saat halaman pertama dibuka
const fadeIn = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export default function Hero({ image, skills }) {
  const { t } = useLang()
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
    <section ref={sectionRef} className="relative -mt-(--nav-h) h-[400vh]">
      <motion.div
        className="sticky top-0 flex h-screen flex-col overflow-hidden bg-white"
        style={{ y: coverY }}
      >
        <motion.div
          className="flex items-end justify-between px-(--pad) pt-[calc(var(--nav-h)+19*var(--u))] mono"
          style={{ opacity: fadeOut }}
        >
          <motion.p {...fadeIn(0.9)}>
            {t('XI / Currently interning', 'XI / Sedang magang')}
            <br />
            {t('From Klaten, Central Java', 'Dari Klaten, Jawa Tengah')}
          </motion.p>
          <motion.p className="text-right" {...fadeIn(1)}>
            {new Date().getFullYear()}
            <br />
            Web Developer
          </motion.p>
        </motion.div>

        <div className="relative top-16 grid flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center [--title-size:calc(185*var(--u))] *:[grid-area:1/1] max-lg:[--title-size:12.9vw]">
          {/* Garis atas & bawah: memanjang dari tengah */}
          <motion.div
            className="absolute inset-x-0 top-[50%] mt-[calc(var(--title-size)*-0.707)] h-[calc(var(--title-size)*1.414)] border-y border-[#9a9a9a]"
            style={{ opacity: fadeOut }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
          />

          {/* Foto: terbuka dari bawah ke atas, lalu membesar saat di-scroll */}
          <motion.div
            ref={photoRef}
            className="relative z-1 aspect-420/558 w-[min(calc(420*var(--u)),calc((100vh-300*var(--u))*0.753))] min-w-[180px] overflow-hidden will-change-transform max-lg:w-[min(58vw,calc((100vh-320px)*0.753))]"
            style={{ scale: photoScale }}
          >
            <motion.img
              src={image}
              className="size-full object-cover object-[45%_center]"
              alt="Anindya Pramesty"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              transition={{ duration: 0.9, ease }}
            />
          </motion.div>

          {/* PORTFOLIO: tiap huruf naik bergantian */}
          <motion.h1
            className="relative z-2 font-serif text-(length:--title-size) leading-none font-normal whitespace-nowrap text-white uppercase mix-blend-difference"
            aria-label="Portfolio"
            style={{ letterSpacing: spacing, paddingLeft: spacingPad, opacity: titleOpacity }}
          >
            {TITLE.map((char, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden py-[0.05em] align-top"
                aria-hidden="true"
              >
                <motion.span
                  className="inline-block"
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
          <motion.div
            className="relative z-3 translate-y-[calc(12%+10*var(--u))] -rotate-8 font-script text-[calc(var(--title-size)*0.7)] whitespace-nowrap text-red max-lg:text-[calc(var(--title-size)*0.95)]"
            style={{ opacity: scriptOpacity, y: scriptY }}
          >
            <motion.span
              className="inline-block px-[0.15em]"
              initial={{ clipPath: 'inset(-30% 100% -30% -10%)' }}
              animate={{ clipPath: 'inset(-30% -10% -30% -10%)' }}
              transition={{ duration: 1.8, delay: 1.1, ease: 'easeInOut' }}
            >
              Anindya Pramesty
            </motion.span>
          </motion.div>

          <motion.div
            className="relative z-3 translate-x-[calc(var(--title-size)*1.59)] translate-y-[calc(var(--title-size)*-0.543)] fs-17.5 whitespace-nowrap max-lg:hidden"
            style={{ opacity: fadeOut }}
          >
            <motion.span {...fadeIn(1.3)}>Web Developer</motion.span>
          </motion.div>
        </div>

        <motion.div
          className="flex items-end justify-between px-(--pad) pb-31 mono"
          style={{ opacity: fadeOut }}
        >
            <motion.a href="#about-intro" className="inline-flex items-end text-red" {...fadeIn(1.2)}>
            {t('Scroll', 'Gulir')}{' '}
            <span className="relative ml-30 inline-block h-30 w-px bg-current text-[0px] after:absolute after:bottom-px after:left-1/2 after:size-14 after:-translate-x-1/2 after:rotate-45 after:border-r after:border-b after:border-current after:content-['']">
              ↓
            </span>
          </motion.a>
          <motion.p className="text-right" {...fadeIn(1.3)}>
            {t('Building clean websites —', 'Membangun website rapi —')}
            <br />
            {t('that are easy to use.', 'yang mudah digunakan.')}
            <br />
            <span className="inline-block pt-7 text-gray">{t('Klaten, Central Java', 'Klaten, Jawa Tengah')}</span>
          </motion.p>
        </motion.div>

        <motion.div style={{ opacity: fadeOut }}>
          <motion.div {...fadeIn(1.4)}>
            <Marquee items={skills} />
          </motion.div>
        </motion.div>

        {/* Lapisan gelap yang muncul saat hero tertutup Statement */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-5 bg-black"
          style={{ opacity: dim }}
        />
      </motion.div>
    </section>
  )
}
