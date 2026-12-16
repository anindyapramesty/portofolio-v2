import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import RevealLines from '../components/animation/RevealLines'
import { ease } from '../components/animation/ease'
import DeskItem from '../components/about/DeskItem'
import DrawSection from '../components/about/DrawSection'
import PencilTitle from '../components/about/PencilTitle'
import PhotoStack from '../components/about/PhotoStack'
import StepCard from '../components/about/StepCard'
import YearCounter from '../components/about/YearCounter'
import useIsStacked from '../components/about/useIsStacked'
import './About.css'
import '../components/about/about-motion.css'

// Ketiga foto di halaman ini memakai file yang sama, hanya posisi potongannya berbeda
const photo = '/image/foto1.webp'
const polaroidPhoto = '/image/foto2.webp'

// Daftar di kiri bawah. bold = huruf tebal, sisanya huruf serif
const tools = [
  { text: 'HTML' },
  { text: 'CSS', bold: true },
  { text: 'JavaScript' },
  { text: 'React', bold: true },
  { text: 'PHP' },
]

const values = [
  { text: 'Clean, responsive', bold: true },
  { text: 'Simple code' },
  { text: 'Easy to use', bold: true },
]

// center = titik tengah barang di dalam .about-pins (ukuran desain 1440px)
// range  = kapan barang keluar dari balik catatan (0 = awal, 1 = akhir)
const stickies = [
  { color: 'yellow', lines: ['HTML', '& CSS'], center: [291, 176], range: [0.2, 0.68], spin: -40 },
  { color: 'pink', lines: ['JavaScript'], center: [406, 306], range: [0.3, 0.76], spin: 50 },
  { color: 'blue', lines: ['Networking'], center: [149, 425], range: [0.4, 0.84], spin: -35 },
  { color: 'green', lines: ['PHP &', 'MySQL'], center: [340, 452], range: [0.5, 0.92], spin: 45 },
]

// Titik tengah kertas catatan, dihitung dari pojok .about-pins
const NOTE_CENTER = [-412, 351]
// Di tablet & HP barang menyebar dari tengah kumpulan sticky note
const PINS_CENTER = [240, 270]

const timeline = [
  { year: 2023, text: 'Started learning HTML and CSS at SMKN 2 Klaten.' },
  {
    year: 2024,
    text: 'Explored web development and strengthened my programming fundamentals.',
  },
  { year: 2025, text: 'Built an IoT dashboard and a village tourism profile site.' },
  { year: 2026, text: 'Interning at CV Futake Indonesia.', current: true },
]

const steps = [
  {
    title: ['Clean', 'Layout'],
    desc: 'A clean and organized website design with intuitive navigation, making it easy for visitors to find the information they need.',
  },
  {
    title: ['Responsive'],
    desc: 'A flexible website design that adapts to phones, tablets, and desktops, ensuring a smooth and consistent user experience across all devices.',
  },
  {
    title: ['Simple', 'Code'],
    desc: 'Clean, readable, and well-organized code that makes future updates and website maintenance easier.',
  },
  {
    title: ['Easy to', 'Use'],
    desc: 'Simple navigation, clear labels, and straightforward paths help visitors find what they need without confusion.',
  },
]

// Teks naik sedikit sambil muncul. Dipicu oleh elemen induknya.
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const stagger = (delay = 0, gap = 0.06) => ({
  hidden: {},
  show: { transition: { delayChildren: delay, staggerChildren: gap } },
})

const arrow = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, delay: 0.5, ease } },
}

function WordList({ items }) {
  return (
    <ul className="about-words">
      {items.map((item) => (
        <motion.li
          key={item.text}
          className={item.bold ? 'is-bold' : undefined}
          variants={rise}
        >
          {item.text}
        </motion.li>
      ))}
    </ul>
  )
}

export default function About() {
  const reduce = useReducedMotion()
  const stacked = useIsStacked()

  /* ----- Ctrl + S: tombol tertekan, foto menjadi berwarna ----- */
  const [pressed, setPressed] = useState(false)
  const [saved, setSaved] = useState(false)
  const timers = useRef([])

  const save = useCallback(() => {
    timers.current.forEach(clearTimeout)
    setPressed(true)
    setSaved(true)
    timers.current = [
      setTimeout(() => setPressed(false), 200),
      setTimeout(() => setSaved(false), 3500),
    ]
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 's') return
      e.preventDefault() // jangan buka jendela "Save page" milik browser
      if (!e.repeat) save()
    }
    window.addEventListener('keydown', onKey)
    // Sekali otomatis di awal, supaya pengunjung tahu tombolnya berfungsi
    const demo = reduce ? undefined : setTimeout(save, 4500)

    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(demo)
      timers.current.forEach(clearTimeout)
    }
  }, [save, reduce])

  /* ----- Meja: barang keluar dari balik catatan saat di-scroll ----- */
  const noteRef = useRef(null)
  const pinsRef = useRef(null)
  const { scrollYProgress: noteProgress } = useScroll({
    target: noteRef,
    offset: ['start 65%', 'start 4%'],
  })
  const { scrollYProgress: pinsProgress } = useScroll({
    target: pinsRef,
    offset: ['start 85%', 'start 25%'],
  })
  const spring = { stiffness: 110, damping: 24 }
  const noteSpring = useSpring(noteProgress, spring)
  const pinsSpring = useSpring(pinsProgress, spring)

  const progress = stacked ? pinsSpring : noteSpring
  const origin = stacked ? PINS_CENTER : NOTE_CENTER
  const from = ([x, y], r) => ({ x: origin[0] - x, y: origin[1] - y, r })

  // Barang bisa digeser dengan mouse, lalu kembali ke tempatnya
  const draggable = {
    drag: !stacked,
    dragSnapToOrigin: true,
    dragElastic: 0.6,
    dragTransition: { bounceStiffness: 260, bounceDamping: 16 },
    whileHover: { scale: 1.04 },
    whileDrag: { scale: 1.08 },
  }

  return (
    <>
      {/* ===== KOLASE: judul, foto, catatan, sticky note ===== */}
      <section className="about-board">
        <motion.div
          className="about-board__lines"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.8, ease }}
        />

        <div className="about-head">
          <p className="mono about-head__label">02 / About</p>
                    <PencilTitle />
        </div>

        <motion.button
          type="button"
          className={pressed ? 'about-keys is-pressed' : 'about-keys'}
          aria-label="Press Ctrl + S"
          onClick={save}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <span className="about-key about-key--ctrl">CTRL</span>
          <span>+</span>
          <span className="about-key about-key--s">S</span>
        </motion.button>

        <PhotoStack photo={photo} saved={saved} />

        <motion.p
          className="about-since"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          Since 2023
          <br />
          Klaten
          <small>2026</small>
        </motion.p>

        <motion.div
          className="about-intro"
          variants={stagger(0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <WordList items={tools} />
          <motion.p className="about-intro__text" variants={rise}>
            From Klaten, Central Java — building clean websites that are easy to
            use.
          </motion.p>
          <WordList items={values} />
        </motion.div>

        <motion.p
          className="about-side"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.6, delay: 0.6, ease }}
        >
          Anindya Pramesty <span>About — Web Developer</span>
        </motion.p>

        {/* Catatan perkenalan */}
        <article ref={noteRef} className="about-note">
          <header className="about-note__head">
            <span>11 Dec 2026</span>
            <span>NOTE NO. 01</span>
          </header>
          <h2 className="about-note__title">
            Hello, I’m <em>Anindya</em>
          </h2>
          <p className="about-note__first">
            I am an Information Systems, Networking, and Applications student at
            SMKN 2 Klaten, currently completing an internship at CV Futake
            Indonesia.
          </p>
          <p>
            I have an interest in web development and information technology.
            Through academic projects and professional internship experience, I
            continue to develop my technical skills, explore new technologies,
            and gain practical knowledge.
          </p>
          <p>
            I am passionate about learning, building useful digital solutions,
            and improving my abilities to prepare for a future career in the
            technology industry.
          </p>
          <footer className="about-note__foot">
            {/* Tanda tangan "ditulis" dari kiri ke kanan */}
            <motion.span
              className="about-note__sign"
              initial={{ clipPath: 'inset(-30% 100% -30% -10%)' }}
              whileInView={{ clipPath: 'inset(-30% -20% -30% -10%)' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            >
              Anindya
            </motion.span>
            <span className="about-note__name">ANINDYA PRAMESTY — 2026</span>
          </footer>
        </article>

        {/* Foto polaroid + sticky note */}
        <div ref={pinsRef} className="about-pins">
          <DeskItem
            className="desk-layer"
            progress={progress}
            from={from([125, 170], 25)}
            range={[0.08, 0.58]}
          >
            <motion.figure className="about-polaroid is-draggable" {...draggable}>
              <span className="about-polaroid__pin" aria-hidden="true">
                &lt;|&gt;
              </span>
              <div className="about-photo about-photo--polaroid">
              <img src={polaroidPhoto} alt="Anindya Pramesty" draggable={false} />
                
              </div>
              <figcaption>Klaten, Central Java</figcaption>
            </motion.figure>
          </DeskItem>

          {stickies.map((s) => (
            <DeskItem
              key={s.color}
              className="desk-layer"
              progress={progress}
              from={from(s.center, s.spin)}
              range={s.range}
            >
              <motion.p
                className={`about-sticky about-sticky--${s.color} is-draggable`}
                {...draggable}
              >
                {s.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </motion.p>
            </DeskItem>
          ))}
        </div>

        {/* Pengalaman & pendidikan */}
        <DeskItem
          className="about-cv"
          progress={progress}
          from={stacked ? { x: 0, y: 80, r: 5 } : { x: -670, y: -310, r: -18 }}
          range={[0.58, 1]}
        >
          <section>
            <h3 className="about-cv__label">Experience</h3>
            <div className="about-cv__row">
              <p className="about-cv__date">2026 – Present</p>
              <div>
                <p className="about-cv__name">
                  CV Futake Indonesia <em>Intern</em>
                </p>
                {/* TODO: ganti dengan tugas/peranmu selama magang */}
                <p className="about-cv__role">[Role &amp; responsibilities]</p>
              </div>
            </div>
          </section>
          <section>
            <h3 className="about-cv__label">Education</h3>
            <div className="about-cv__row">
              {/* TODO: ganti [Year] dengan tahun masuk sekolah */}
              <p className="about-cv__date">[Year] – Present</p>
              <div>
                <p className="about-cv__name">SMKN 2 Klaten</p>
                <p className="about-cv__major">
                  Information Systems, Networking &amp; Applications
                </p>
              </div>
            </div>
          </section>
        </DeskItem>
      </section>

      {/* ===== TIMELINE ===== */}
      <DrawSection className="about-timeline">
        <div className="about-timeline__head mono">
          <span>Timeline</span>
          <span>2023 → 2026</span>
        </div>
        <ol className="about-timeline__list">
          {timeline.map((t, i) => (
            <li key={t.year} className={t.current ? 'is-current' : undefined}>
              <YearCounter year={t.year} delay={i * 0.15} />
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.15, ease }}
              >
                {t.text}
              </motion.p>
            </li>
          ))}
        </ol>
      </DrawSection>

      {/* ===== HOW I BUILD ===== */}
      <DrawSection className="about-build">
        <p className="mono">Web development</p>
        <div className="about-build__head">
          <RevealLines as="h2">
            <>
              How I <em>build</em>
            </>
          </RevealLines>
          <span className="mono">({String(steps.length).padStart(2, '0')} steps)</span>
        </div>
        <ol className="about-build__list">
          {steps.map((s, i) => (
            <StepCard
              key={s.title.join(' ')}
              number={String(i + 1).padStart(2, '0')}
              title={s.title}
              desc={s.desc}
            />
          ))}
        </ol>
      </DrawSection>

      {/* ===== CTA ===== */}
      <DrawSection className="about-cta">
        <p>Have a project idea, collaboration opportunity, or just want to say hello?</p>
        <Link to="/contact" aria-label="Say hello">
          <motion.span variants={rise}>Say </motion.span>
          <motion.em variants={stagger(0.15, 0.05)}>
            {'hello.'.split('').map((char, i) => (
              <motion.span key={i} className="hello-char" style={{ '--i': i }} variants={rise}>
                {char}
              </motion.span>
            ))}
          </motion.em>
          <motion.span className="about-cta__arrow" variants={arrow} aria-hidden="true" />
        </Link>
      </DrawSection>
    </>
  )
}