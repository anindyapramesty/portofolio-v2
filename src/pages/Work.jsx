import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import useLang from '../hooks/useLang'
import useProjects from '../hooks/useProjects'
import { ease } from '../utils/ease'
import RevealLines from '../components/shared/RevealLines'
import DrawLine from '../components/work/DrawLine'
import LaptopPhoto from '../components/work/LaptopPhoto'
import ScrambleText from '../components/shared/ScrambleText'
import WorkTitle from '../components/work/WorkTitle'

// Posisi 4 sudut layar laptop di tiap foto, dalam persen [x, y]:
// kiri atas, kanan atas, kanan bawah, kiri bawah
const laptops = {
  'iot-dashboard': {
    screen: [
      [31.5, 16.5],
      [81.8, 14],
      [79, 73],
      [28.2, 70.5],
    ],
    command: 'npm run iot-dashboard',
  },
  'desa-wisata-prambanan': {
    screen: [
      [34.8, 19.9],
      [85.2, 17.4],
      [82.8, 71.1],
      [31.3, 70.1],
    ],
    command: 'npm run desa-wisata',
  },
  'futastone-beton-precast': {
    screen: [
      [17.2, 13.7],
      [68.5, 16.2],
      [72.5, 69.5],
      [19.9, 73.1],
    ],
    command: 'open futastone.com',
  },
}

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const introGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.9 } },
}

// Judul naik dari balik masker
const rise = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

const arrow = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, delay: 0.5, ease } },
}

const onView = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.4 },
}

export default function Work() {
  const { t } = useLang()
  const { projects } = useProjects()

  return (
    <div className="px-(--pad)">
      {/* ===== JUDUL ===== */}
      <header className="border-b-0 pt-17">
        <div className="flex justify-between mono fs-[10.4]/9">
          <ScrambleText text={t('03 / Work', '03 / Karya')} delay={0.2} />
          <ScrambleText
           text={`${String(projects.length).padStart(2, '0')} ${t('Projects', 'Project')} — 2026`}
            delay={0.2}
          />
        </div>

        <div className="flex items-end justify-between py-33 max-lg:flex-col max-lg:items-start max-lg:gap-24 max-lg:pt-24">
          <WorkTitle />
          <motion.div
            className="w-442 fs-15/11 leading-[1.6] max-lg:w-full max-lg:max-w-442"
            variants={introGroup}
            {...onView}
          >
            <motion.p variants={fadeUp}>
              {t(
                'Explore three web development projects built using HTML, CSS, JavaScript, React, and WordPress.',
                'Tiga project pengembangan web yang dibuat dengan HTML, CSS, JavaScript, React, dan WordPress.',
              )}
            </motion.p>
            <motion.p className="mt-12 text-gray" variants={fadeUp}>
              {t(
                'Featuring an interactive IoT dashboard, a village tourism website, and product category pages sliced during my internship.',
                'Ada dasbor IoT interaktif, website desa wisata, dan halaman kategori produk yang saya slicing saat magang.',
              )}
            </motion.p>
          </motion.div>
        </div>
        <DrawLine delay={0.5} />
      </header>

      {/* ===== DAFTAR PROJECT ===== */}
      <section>
        <div className="flex items-end justify-between border-b-0 pt-91 pb-15 max-lg:pt-64 max-md:flex-col max-md:items-start max-md:gap-12 max-md:pb-16">
          <RevealLines
            as="h2"
            className="font-serif fs-44.5 leading-[1.52] font-normal max-md:fs-42"
          >
            <>
              <sup className="mr-9 align-top mono fs-10.5/9">{t('(Index)', '(Daftar)')}</sup>
              {t('All projects', 'Semua karya')}
            </>
          </RevealLines>
          <p className="pb-12 mono fs-[9.6]/9 text-gray">
            <ScrambleText text={t('No. / Project / Category / Stack / Year', 'No. / Project / Kategori / Stack / Tahun')} />
          </p>
        </div>
        <DrawLine />

        <ul className="group/grid grid grid-cols-2 gap-x-34 gap-y-80 pt-36 pb-119 max-lg:gap-x-24 max-lg:pt-28 max-lg:pb-80 max-md:grid-cols-1 max-md:gap-y-56">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className="group/card transition-opacity duration-600 group-has-[[data-laptop]:hover]/grid:not-hover:opacity-30"
            >
              <LaptopPhoto
                to={`/work/${p.slug}`}
                src={p.image}
                alt={p.title}
                screen={laptops[p.slug].screen}
                command={laptops[p.slug].command}
                delay={i * 0.45}
              />

              <div className="flex justify-between border-b-0 pt-13 pb-9 mono fs-9.5/9">
                <ScrambleText text={`No. ${p.number} — ${p.work.label}`} delay={i * 0.2} />
                <ScrambleText text={p.year} delay={i * 0.2} />
              </div>
              <DrawLine delay={i * 0.2} />

              <motion.div
                className="flex items-center justify-between gap-24 pt-12 max-lg:flex-col max-lg:items-start max-lg:gap-20"
                variants={group}
                {...onView}
              >
                <div>
                  <h3 className="font-serif fs-44 leading-[1.2] font-normal max-lg:text-[length:clamp(32px,4.6vw,42px)]">
                    <span className="mb-[-0.2em] block overflow-hidden pb-[0.2em]">
                      <motion.span className="inline-block will-change-transform" variants={rise}>
                        {p.work.title}
                        {p.work.titleItalic && <em> {p.work.titleItalic}</em>}
                      </motion.span>
                    </span>
                  </h3>
                  <motion.p
                    className="mt-14 max-w-500 fs-13/11 leading-[1.5] text-gray group-nth-2/card:mt-2 max-lg:mt-8 max-lg:fs-14 max-lg:group-nth-2/card:mt-8 max-lg:group-nth-2/card:fs-14"
                    variants={fadeUp}
                  >
                    {p.work.description}
                  </motion.p>
                </div>
                <motion.div variants={fadeUp}>
                  <Link
                    to={`/work/${p.slug}`}
                    className="block shrink-0 border-b border-current pb-4 mono fs-9.5/9 whitespace-nowrap transition-colors duration-300 hover:text-red"
                  >
                    {t('Read case study ↗', 'Baca studi kasus ↗')}
                  </Link>
                </motion.div>
              </motion.div>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== SAY HELLO ===== */}
      <DrawLine />
      <motion.section
        className="border-t-0 pt-110 pb-80 max-md:pt-64 max-md:pb-48"
        variants={group}
        {...onView}
      >
        <motion.p className="fs-13/11 text-gray" variants={fadeUp}>
          {t(
            'Have a project idea, collaboration opportunity, or just want to say hello?',
            'Punya ide project, peluang kerja sama, atau sekadar ingin menyapa?',
          )}
        </motion.p>
        <Link
          to="/contact"
          className="group mt-5 inline-flex items-center font-serif fs-108 leading-[1.3] max-lg:text-[length:clamp(64px,14vw,108px)]"
        >
          <span className="mb-[-0.2em] block overflow-hidden pb-[0.2em]">
            <motion.span className="inline-block will-change-transform" variants={rise}>
              Say <em className="text-red">hello.</em>
            </motion.span>
          </span>
          <motion.span
            className="relative ml-54 h-px w-108 origin-left bg-black transition-[width] duration-500 ease-smooth group-hover:w-190 after:absolute after:-top-7 after:right-0 after:size-14 after:rotate-45 after:border-t after:border-r after:border-black after:content-[''] max-md:hidden"
            variants={arrow}
            aria-hidden="true"
          />
        </Link>
      </motion.section>
    </div>
  )
}
