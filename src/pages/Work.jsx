import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { projects } from '../data/projects'
import { ease } from '../components/animation/ease'
import RevealLines from '../components/animation/RevealLines'
import DrawLine from '../components/work/DrawLine'
import LaptopPhoto from '../components/work/LaptopPhoto'
import ScrambleText from '../components/work/ScrambleText'
import WorkTitle from '../components/work/WorkTitle'
import './Work.css'
import '../components/work/work-motion.css'

// Posisi 4 sudut layar laptop di tiap foto, dalam persen [x, y]:
// kiri atas, kanan atas, kanan bawah, kiri bawah
const laptops = {
  'iot-dashboard': {
    screen: [[31.5, 16.5], [81.8, 14], [79, 73], [28.2, 70.5]],
    command: 'npm run iot-dashboard',
  },
  'desa-wisata-prambanan': {
    screen: [[34.8, 19.9], [85.2, 17.4], [82.8, 71.1], [31.3, 70.1]],
    command: 'npm run desa-wisata',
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
  return (
    <div className="work-page">
      {/* ===== JUDUL ===== */}
      <header className="work-hero">
        <div className="work-hero__labels mono">
          <ScrambleText text="03 / Work" delay={0.2} />
          <ScrambleText
            text={`${String(projects.length).padStart(2, '0')} Projects — 2025`}
            delay={0.2}
          />
        </div>

        <div className="work-hero__row">
          <WorkTitle />
          <motion.div className="work-hero__text" variants={introGroup} {...onView}>
            <motion.p variants={fadeUp}>
              Explore two web development projects built using HTML, CSS, JavaScript, and React.
            </motion.p>
            <motion.p variants={fadeUp}>
              Featuring an interactive IoT dashboard and a village tourism website
              designed with clean layouts, responsive interfaces, and user-friendly
              navigation.
            </motion.p>
          </motion.div>
        </div>
        <DrawLine delay={0.5} />
      </header>

      {/* ===== DAFTAR PROJECT ===== */}
      <section>
        <div className="work-index">
          <RevealLines as="h2" className="work-index__title">
            <>
              <sup className="mono">(Index)</sup>All projects
            </>
          </RevealLines>
          <p className="work-index__cols mono">
            <ScrambleText text="No. / Project / Category / Stack / Year" />
          </p>
        </div>
        <DrawLine />

        <ul className="work-grid">
          {projects.map((p, i) => (
            <li key={p.slug} className="work-card">
              <LaptopPhoto
                to={`/work/${p.slug}`}
                src={p.image}
                alt={p.title}
                screen={laptops[p.slug].screen}
                command={laptops[p.slug].command}
                delay={i * 0.45}
              />

              <div className="work-card__info mono">
                <ScrambleText text={`No. ${p.number} — ${p.work.label}`} delay={i * 0.2} />
                <ScrambleText text={p.year} delay={i * 0.2} />
              </div>
              <DrawLine delay={i * 0.2} />

              <motion.div className="work-card__body" variants={group} {...onView}>
                <div>
                  <h3 className="work-card__title">
                    <span className="reveal-mask">
                      <motion.span className="reveal-mask__inner" variants={rise}>
                        {p.work.title}
                        {p.work.titleItalic && <em> {p.work.titleItalic}</em>}
                      </motion.span>
                    </span>
                  </h3>
                  <motion.p className="work-card__desc" variants={fadeUp}>
                    {p.work.description}
                  </motion.p>
                </div>
                <motion.div variants={fadeUp}>
                  <Link to={`/work/${p.slug}`} className="work-card__link mono">
                    Read case study ↗
                  </Link>
                </motion.div>
              </motion.div>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== SAY HELLO ===== */}
      <DrawLine />
      <motion.section className="work-cta" variants={group} {...onView}>
        <motion.p variants={fadeUp}>
          Have a project idea, collaboration opportunity, or just want to say hello?
        </motion.p>
        <Link to="/contact">
          <span className="reveal-mask">
            <motion.span className="reveal-mask__inner" variants={rise}>
              Say <em>hello.</em>
            </motion.span>
          </span>
          <motion.span className="work-cta__arrow" variants={arrow} aria-hidden="true" />
        </Link>
      </motion.section>
    </div>
  )
}