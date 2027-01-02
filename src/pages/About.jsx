import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import RevealLines from '../components/shared/RevealLines'
import { ease } from '../utils/ease'
import DeskItem from '../components/about/DeskItem'
import DrawSection from '../components/about/DrawSection'
import PencilTitle from '../components/about/PencilTitle'
import PhotoStack from '../components/about/PhotoStack'
import StepCard from '../components/about/StepCard'
import YearCounter from '../components/about/YearCounter'
import useIsStacked from '../hooks/useIsStacked'
import useLang from '../hooks/useLang'

// Ketiga foto di halaman ini memakai file yang sama, hanya posisi potongannya berbeda
const photo = '/image/about/foto1.webp'
const polaroidPhoto = '/image/about/foto2.webp'

// Daftar di kiri bawah. bold = huruf tebal, sisanya huruf serif
const tools = [
  { text: 'HTML' },
  { text: 'CSS', bold: true },
  { text: 'JavaScript' },
  { text: 'React', bold: true },
  { text: 'PHP' },
]

const values = [
  { text: ['Clean, responsive', 'Rapi, responsif'], bold: true },
  { text: ['Simple code', 'Kode sederhana'] },
  { text: ['Easy to use', 'Mudah digunakan'], bold: true },
]

// center = titik tengah barang di dalam .about-pins (ukuran desain 1440px)
// range  = kapan barang keluar dari balik catatan (0 = awal, 1 = akhir)
const stickies = [
  { color: 'yellow', lines: ['HTML', '& CSS'], center: [291, 176], range: [0.2, 0.68], spin: -40 },
  { color: 'pink', lines: ['JavaScript'], center: [406, 306], range: [0.3, 0.76], spin: 50 },
  { color: 'blue', lines: ['React'], center: [149, 425], range: [0.4, 0.84], spin: -35 },
  { color: 'green', lines: ['PHP &', 'MySQL'], center: [340, 452], range: [0.5, 0.92], spin: 45 },
]

// Posisi, putaran, dan warna tiap sticky note
const stickyStyle = {
  yellow: 'top-105 left-220 -rotate-3 bg-[#f9e67d]',
  pink: 'top-235 left-335 rotate-2 bg-[#f6b3c5]',
  blue: 'top-350 left-74 w-150 rotate-1 bg-[#d0e3f6]',
  green: 'top-377 left-265 w-150 -rotate-[3.5deg] bg-[#d9f1c2]',
}

// Titik tengah kertas catatan, dihitung dari pojok .about-pins
const NOTE_CENTER = [-412, 351]
// Di tablet & HP barang menyebar dari tengah kumpulan sticky note
const PINS_CENTER = [240, 270]

const timeline = [
  { year: 2023, text: [
      'Started learning HTML and CSS at SMKN 2 Klaten.',
      'Mulai belajar HTML dan CSS di SMKN 2 Klaten.',
    ] },
  {
    year: 2024,
    text: [
      'Explored web development and strengthened my programming fundamentals.',
      'Mendalami pengembangan web dan memperkuat dasar pemrograman.',
    ],
  },
  { year: 2025, text: [
      'Built an IoT dashboard and a village tourism profile site.',
      'Membuat dasbor IoT dan website profil desa wisata.',
    ] },
  { year: 2026, text: ['Interning at CV Futake Indonesia.', 'Magang di CV Futake Indonesia.'], current: true },
]

const steps = [
  {
    title: [
      ['Clean', 'Layout'],
      ['Tata Letak', 'Rapi'],
    ],
    desc: [
      'A clean and organized website design with intuitive navigation, making it easy for visitors to find the information they need.',
      'Desain website yang rapi dan teratur dengan navigasi yang jelas, sehingga pengunjung mudah menemukan informasi yang dibutuhkan.',
    ],
  },
  {
    title: [['Responsive'], ['Responsif']],
    desc: [
      'A flexible website design that adapts to phones, tablets, and desktops, ensuring a smooth and consistent user experience across all devices.',
      'Desain website yang menyesuaikan layar HP, tablet, dan desktop, sehingga nyaman dan konsisten dipakai di semua perangkat.',
    ],
  },
  {
    title: [
      ['Simple', 'Code'],
      ['Kode', 'Sederhana'],
    ],
    desc: [
      'Clean, readable, and well-organized code that makes future updates and website maintenance easier.',
      'Kode yang rapi, mudah dibaca, dan tersusun baik, sehingga website lebih mudah diperbarui dan dirawat.',
    ],
  },
  {
    title: [
      ['Easy to', 'Use'],
      ['Mudah', 'Digunakan'],
    ],
    desc: [
      'Simple navigation, clear labels, and straightforward paths help visitors find what they need without confusion.',
      'Navigasi sederhana, label yang jelas, dan alur yang langsung membantu pengunjung menemukan yang dicari tanpa bingung.',
    ],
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
    <ul className="text-center font-serif fs-22 leading-24 uppercase">
      {items.map((item) => (
        <motion.li
          key={item.text}
          className={item.bold ? 'font-sans fs-22 font-semibold tracking-[-0.01em]' : undefined}
          variants={rise}
        >
          {item.text}
        </motion.li>
      ))}
    </ul>
  )
}

export default function About() {
  const { t } = useLang()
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
      <section className="relative h-1969 overflow-clip [--u:calc(100vw/1440)] max-lg:flex max-lg:h-auto max-lg:flex-col max-lg:items-center max-lg:gap-56 max-lg:px-(--pad) max-lg:pt-18 max-lg:pb-72 max-lg:[--u:1px]">
        <motion.div
          className="absolute inset-x-[22%] inset-y-0 origin-top border-r border-[#f0efe9] bg-[linear-gradient(90deg,#f0efe9_1px,transparent_1px)] bg-size-[25%_100%] max-lg:absolute max-lg:inset-x-[22%] max-lg:inset-y-0"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.8, ease }}
        />

        <div className="absolute top-18 left-(--pad) max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:self-start">
          <p className="-mb-9 mono max-lg:mb-10">{t('02 / About', '02 / Tentang')}</p>
          <PencilTitle />
        </div>

        <motion.button
          type="button"
          className="group/keys absolute top-427 left-441 flex items-center gap-9 font-mono fs-14 max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:-mt-24"
          data-pressed={pressed || undefined}
          aria-label={t('Press Ctrl + S', 'Tekan Ctrl + S')}
          onClick={save}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <span className="grid h-46 w-72 translate-y-8 -rotate-8 animate-key-hint place-items-center rounded-[--spacing(7)] border border-black bg-white [box-shadow:--spacing(3)_--spacing(4)_0_var(--color-black)] transition-[box-shadow,translate] duration-120 group-hover/keys:animate-none group-data-pressed/keys:transform-[translate(--spacing(3),--spacing(4))] group-data-pressed/keys:animate-none group-data-pressed/keys:[box-shadow:0_0_0_var(--color-black)] motion-reduce:animate-none">
            CTRL
          </span>
          <span>+</span>
          <span className="grid size-46 -translate-y-4 rotate-2 animate-key-hint place-items-center rounded-[--spacing(7)] border border-black bg-white [box-shadow:--spacing(3)_--spacing(4)_0_var(--color-black)] transition-[box-shadow,translate] duration-120 [animation-delay:4.12s] group-hover/keys:animate-none group-data-pressed/keys:transform-[translate(--spacing(3),--spacing(4))] group-data-pressed/keys:animate-none group-data-pressed/keys:[box-shadow:0_0_0_var(--color-black)] motion-reduce:animate-none">
            S
          </span>
        </motion.button>

        <PhotoStack photo={photo} saved={saved} />

        <motion.p
          className="absolute top-809 left-840 fs-20 leading-[1.06] font-medium uppercase max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          {t('Since 2023', 'Sejak 2023')}
          <br />
          Klaten
          <small className="mt-6 block font-mono fs-9">2026</small>
        </motion.p>

        <motion.div
          className="absolute top-683 left-65 w-244 max-lg:relative max-lg:inset-x-auto max-lg:top-auto"
          variants={stagger(0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <WordList items={tools} />
          <motion.p className="my-16 fs-10 leading-normal text-gray uppercase max-lg:text-center max-lg:fs-11" variants={rise}>
            {t(
              'From Klaten, Central Java — building clean websites that are easy to use.',
              'Dari Klaten, Jawa Tengah — membangun website rapi yang mudah digunakan.',
            )}
          </motion.p>
          <WordList items={values.map((v) => ({ ...v, text: t(...v.text) }))} />
        </motion.div>

        <motion.p
          className="absolute top-145 right-[calc(var(--pad)-4*var(--u))] flex items-center gap-16 fs-27 leading-none font-medium whitespace-nowrap uppercase [writing-mode:vertical-rl] max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:hidden"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.6, delay: 0.6, ease }}
        >
          Anindya Pramesty{' '}
          <span className="font-mono fs-10 font-normal tracking-[0.3em]">
            {t('About — Web Developer', 'Tentang — Web Developer')}
          </span>
        </motion.p>

        {/* Catatan perkenalan */}
        <article
          ref={noteRef}
          className="absolute top-1114 left-116 z-2 min-h-573 w-576 rotate-[0.6deg] bg-[#fbf9f5] px-48 py-44 fs-[14.8] leading-[1.7] shadow-[0_--spacing(26)_--spacing(44)_--spacing(-22)_rgba(0,0,0,0.28)] before:absolute before:inset-0 before:-z-1 before:rotate-[-1.2deg] before:bg-[#fbf9f5] before:shadow-[0_0_--spacing(24)_rgba(0,0,0,0.06)] before:content-[''] max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:min-h-0 max-lg:w-full max-lg:max-w-576 max-lg:px-[clamp(22px,6vw,48px)] max-lg:py-[clamp(24px,6vw,44px)]"
        >
          <header className="flex justify-between border-b border-black pb-10 font-mono fs-11 text-gray">
            <span>{t('11 Dec 2026', '11 Des 2026')}</span>
            <span>{t('NOTE NO. 01', 'CATATAN NO. 01')}</span>
          </header>
          <h2 className="mt-24 mb-16 font-serif fs-50 leading-[1.1] font-normal whitespace-nowrap max-lg:text-[clamp(32px,9vw,54px)] max-lg:whitespace-normal">
            {t('Hello, I’m', 'Halo, saya')} <em>Anindya</em>
          </h2>
          <p className="pr-10 first-letter:float-left first-letter:pr-8 first-letter:font-serif first-letter:fs-62 first-letter:leading-[0.85]">
            {t(
              'I am an Information Systems, Networking, and Applications student at SMKN 2 Klaten, currently completing an internship at CV Futake Indonesia.',
              'Saya siswa Sistem Informasi, Jaringan, dan Aplikasi di SMKN 2 Klaten yang sedang magang di CV Futake Indonesia.',
            )}
          </p>
          <p className="mt-17 pr-4">
            {t(
              'I have an interest in web development and information technology. Through academic projects and professional internship experience, I continue to develop my technical skills, explore new technologies, and gain practical knowledge.',
              'Saya tertarik pada pengembangan web dan teknologi informasi. Lewat project sekolah dan pengalaman magang, saya terus mengembangkan kemampuan teknis, mencoba teknologi baru, dan menambah pengetahuan praktis.',
            )}
          </p>
          <p className="mt-17 pr-4">
            {t(
              'I am passionate about learning, building useful digital solutions, and improving my abilities to prepare for a future career in the technology industry.',
              'Saya senang belajar, membuat solusi digital yang bermanfaat, dan meningkatkan kemampuan sebagai bekal berkarier di industri teknologi.',
            )}
          </p>
          <footer className="mt-6 flex flex-wrap items-end justify-between">
            {/* Tanda tangan "ditulis" dari kiri ke kanan */}
            <motion.span
              className="-ml-4 font-script fs-64 leading-[1.2] text-red max-md:fs-46"
              initial={{ clipPath: 'inset(-30% 100% -30% -10%)' }}
              whileInView={{ clipPath: 'inset(-30% -20% -30% -10%)' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            >
              Anindya
            </motion.span>
            <span className="pb-16 font-mono fs-10 whitespace-nowrap text-gray">
              ANINDYA PRAMESTY — 2026
            </span>
          </footer>
        </article>

        {/* Foto polaroid + sticky note */}
        <div
          ref={pinsRef}
          className="absolute top-1049 left-816 h-540 w-480 max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:[--u:min(1px,calc((100vw-2*var(--pad))/480))]"
        >
          <DeskItem
            className="pointer-events-none absolute inset-0 active:z-3"
            progress={progress}
            from={from([125, 170], 25)}
            range={[0.08, 0.58]}
          >
            <motion.figure
              className="pointer-events-auto absolute top-25 left-3 w-244 rotate-3 cursor-grab bg-white p-10 shadow-[0_--spacing(14)_--spacing(30)_--spacing(-8)_rgba(0,0,0,0.28)] select-none active:cursor-grabbing"
              {...draggable}
            >
              <span
                className="absolute -top-24 left-71 z-1 grid size-56 place-items-center rounded-full bg-[#b7f141] font-sans fs-17"
                aria-hidden="true"
              >
                &lt;|&gt;
              </span>
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={polaroidPhoto}
                  alt="Anindya Pramesty"
                  draggable={false}
                  className="absolute top-0 left-0 size-full max-w-none object-cover object-[50%_30%]"
                />
              </div>
              <figcaption className="pt-13 pb-12 text-center font-serif fs-20 leading-[1.2] font-medium">
                {t('Klaten, Central Java', 'Klaten, Jawa Tengah')}
              </figcaption>
            </motion.figure>
          </DeskItem>

          {stickies.map((s) => (
            <DeskItem
              key={s.color}
              className="pointer-events-none absolute inset-0 active:z-3"
              progress={progress}
              from={from(s.center, s.spin)}
              range={s.range}
            >
              <motion.p
                className={`pointer-events-auto absolute flex aspect-square w-142 cursor-grab flex-col items-center justify-center font-serif fs-25 leading-none font-medium shadow-[0_--spacing(12)_--spacing(20)_--spacing(-10)_rgba(0,0,0,0.3)] select-none active:cursor-grabbing ${stickyStyle[s.color]}`}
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
          className="absolute top-1583 left-887 w-375 rotate-[0.8deg] bg-white pt-20 pr-20 pb-25 pl-26 shadow-[0_--spacing(18)_--spacing(34)_--spacing(-14)_rgba(0,0,0,0.3)] max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:w-full max-lg:max-w-420"
          progress={progress}
          from={stacked ? { x: 0, y: 80, r: 5 } : { x: -670, y: -310, r: -18 }}
          range={[0.58, 1]}
        >
          <section>
            <h3 className="font-mono fs-10 font-normal tracking-[0.08em] text-gray uppercase">
              {t('Experience', 'Pengalaman')}
            </h3>
            <div className="mt-18 grid grid-cols-[--spacing(72)_1fr] gap-14">
                <p className="pt-5 font-mono fs-11 leading-tight">{t('Jun 2026 – Present', 'Jun 2026 – Sekarang')}</p>
              <div>
                <p className="font-serif fs-19.5 leading-[1.2] font-medium">
                  CV Futake Indonesia <em className="fs-14 font-normal text-gray">{t('Intern', 'Magang')}</em>
                </p>
                 <ul className="mt-5 list-disc pl-14 fs-11 leading-normal text-muted">
                  <li>
                    {t(
                      'Migrated company websites from an old server to a new one',
                      'Memindahkan website perusahaan dari server lama ke server baru',
                    )}
                  </li>
                  <li>
                    {t(
                      'Sliced the Precast Concrete product category pages for Futastone',
                      'Slicing halaman kategori produk beton precast untuk Futastone',
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section className="mt-12 border-t border-hairline pt-14">
            <h3 className="font-mono fs-10 font-normal tracking-[0.08em] text-gray uppercase">
              {t('Education', 'Pendidikan')}
            </h3>
            <div className="mt-18 grid grid-cols-[--spacing(72)_1fr] gap-14">
                <p className="pt-5 font-mono fs-11 leading-tight">{t('2023 – Present', '2023 – Sekarang')}</p>
              <div>
                <p className="font-serif fs-19.5 leading-[1.2] font-medium">SMKN 2 Klaten</p>
                <p className="mt-3 font-serif fs-15 leading-[1.35] text-[#555555] italic">
                  {t(
                    'Information Systems, Networking & Applications',
                    'Sistem Informasi, Jaringan & Aplikasi',
                  )}
                </p>
              </div>
            </div>
          </section>
        </DeskItem>
      </section>

      {/* ===== TIMELINE ===== */}
      <DrawSection className="mt-40 pt-28 pb-118 max-md:mt-0 max-md:pb-72">
        <div className="flex justify-between mono text-gray">
          <span>{t('Timeline', 'Perjalanan')}</span>
          <span>2023 → 2026</span>
        </div>
        <ol className="mt-48 grid grid-cols-4 gap-x-56 max-lg:gap-x-40 max-md:grid-cols-2 max-md:gap-x-0 max-md:gap-y-40">
          {timeline.map((item, i) => (
            <li
              key={item.year}
              className="not-first:-ml-29 not-first:border-l not-first:border-hairline not-first:pl-28 max-lg:not-first:-ml-20 max-lg:not-first:pl-19 max-md:pr-16 max-md:not-first:ml-0 max-md:not-first:pl-16 max-md:odd:border-l-0 max-md:odd:pl-0"
            >
              <YearCounter year={item.year} delay={i * 0.15} current={item.current} />
              <motion.p
                className="mt-20 fs-15/11 leading-[1.55] max-lg:fs-14"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.15, ease }}
              >
                {t(...item.text)}
              </motion.p>
            </li>
          ))}
        </ol>
      </DrawSection>

      {/* ===== HOW I BUILD ===== */}
      <DrawSection className="pt-66 pb-110 max-md:pt-48 max-md:pb-72">
        <p className="mono">{t('Web development', 'Pengembangan web')}</p>
        <div className="flex items-end justify-between gap-24">
          <RevealLines
            as="h2"
            className="font-serif fs-[99.4] leading-tight font-normal max-lg:fs-64 max-md:text-[clamp(40px,12.5vw,56px)] max-md:whitespace-nowrap"
          >
            <>
              {t('How I', 'Cara')} <em className="text-red">{t('build', 'kerja')}</em>
            </>
          </RevealLines>
          <span className="pb-22 mono whitespace-nowrap max-md:pb-12">
            ({String(steps.length).padStart(2, '0')} {t('steps', 'langkah')})
          </span>
        </div>
        <ol className="mx-auto mt-48 mb-0 flex w-[94.4%] flex-col gap-49 max-md:mt-28 max-md:w-full max-md:gap-28">
          {steps.map((s, i) => (
            <StepCard
              key={i}
              number={String(i + 1).padStart(2, '0')}
              title={t(...s.title)}
              desc={t(...s.desc)}
            />
          ))}
        </ol>
      </DrawSection>

      {/* ===== CTA ===== */}
      <DrawSection className="pt-112 pb-76 max-md:pt-64 max-md:pb-48">
        <p className="fs-13/11 text-gray">
          {t(
            'Have a project idea, collaboration opportunity, or just want to say hello?',
            'Punya ide project, peluang kerja sama, atau sekadar ingin menyapa?',
          )}
        </p>
        <Link
          to="/contact"
          aria-label="Say hello"
          className="group mt-8 inline-flex items-center font-serif fs-108 leading-[1.3] whitespace-pre max-lg:text-[clamp(64px,14vw,108px)]"
        >
          <motion.span variants={rise}>Say </motion.span>
          <motion.em className="text-red" variants={stagger(0.15, 0.05)}>
            {'hello.'.split('').map((char, i) => (
              <motion.span
                key={i}
                className="inline-block group-hover:animate-hello-wave motion-reduce:group-hover:animate-none"
                style={{ '--i': i }}
                variants={rise}
              >
                {char}
              </motion.span>
            ))}
          </motion.em>
          <motion.span
            className="relative ml-54 h-px w-108 origin-left bg-black transition-[width] duration-600 ease-smooth group-hover:w-[190px] after:absolute after:-top-7 after:right-0 after:size-14 after:rotate-45 after:border-t after:border-r after:border-black after:content-[''] max-md:hidden"
            variants={arrow}
            aria-hidden="true"
          />
        </Link>
      </DrawSection>
    </>
  )
}
