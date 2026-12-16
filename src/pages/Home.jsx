import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import Hero from '../components/home/Hero'
import CoverSheet from '../components/home/CoverSheet'
import Statement from '../components/home/Statement'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/animation/Reveal'
import { ease } from '../components/animation/ease'
import RevealLines from '../components/animation/RevealLines'
import { projects } from '../data/projects'
import './Home.css'

// Gambar diambil dari folder public/images/
const heroImg = '/image/hero.webp'
const statementImg = '/image/foto-anindya.jpeg'

const skills = [
  { text: 'HTML' },
  { text: 'CSS', italic: true },
  { text: 'JavaScript' },
  { text: 'React', italic: true },
  { text: 'MySQL' },
  { text: 'PHP', italic: true },
]

const stats = [
  { value: '02', label: 'Projects built' },
  { value: '06', label: 'Tools I use' },
  { value: '2023', label: 'Started learning to code' },
]

const focus = [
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

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <Hero image={heroImg} skills={skills} />

      {/* Semua section di bawah ini naik menutupi hero (efek tirai) */}
      <CoverSheet>
        {/* ===== STATEMENT ===== */}
        <Statement image={statementImg} />

        {/* ===== ABOUT INTRO ===== */}
        <section className="intro container">
          <Reveal>
            <p className="mono">(01) About</p>
          </Reveal>
          <div>
            <Reveal>
              <p className="intro__lead">
                An Information Systems, Networking, and Applications student at
                SMKN 2 Klaten, currently completing an internship at{' '}
                <em className="text-red">CV Futake Indonesia.</em>
              </p>
            </Reveal>
            <Reveal className="intro__more" delay={0.15}>
              <p>
                Passionate about web development and information technology,
                and continuously improving technical skills through hands-on
                projects and real-world experience.
              </p>
              <Link to="/about" className="mono link-underline">
                More about me ↗
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="stats container">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stats__item" delay={i * 0.12}>
              <p className="stats__value">{s.value}</p>
              <p className="mono stats__label">{s.label}</p>
            </Reveal>
          ))}
        </section>

        {/* ===== SELECTED WORK ===== */}
        <section className="work container">
          <div className="work__labels mono">
            <span>(02) Selected work</span>
            <span>{String(projects.length).padStart(2, '0')} Projects</span>
          </div>

          <RevealLines as="h2" className="work__heading">
            <span>
              Explore two <em>web</em>
            </span>
            <span>
              <em>development</em> projects
            </span>
          </RevealLines>
          <Reveal>
            <p className="work__desc">
              Built using HTML, CSS, JavaScript, and React — featuring an
              interactive IoT dashboard and a village tourism website designed
              with clean layouts, responsive interfaces, and user-friendly
              navigation.
            </p>
          </Reveal>

          {/* Card bertumpuk sesuai desain; animasinya ada di ProjectCard */}
          <div className="work__list">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} total={projects.length} />
            ))}
          </div>

          <Reveal className="work__all">
            <Link to="/work" className="btn-pill mono">
              View all work ↗
            </Link>
          </Reveal>
        </section>

        {/* ===== FOCUS ===== */}
        <section className="focus container">
          <div className="focus__head">
            <RevealLines as="h2" className="focus__title">
              <span>
                <sup className="mono">(03)</sup>Focus
              </span>
            </RevealLines>
            <Reveal>
              <p className="focus__intro">
                Every website starts with clear structure. Here is what I focus
                on, from the first layout to the final line of code.
              </p>
            </Reveal>
          </div>

          <ol className="focus__list">
            {focus.map((f, i) => (
              <motion.li
                key={i}
                className="focus__card"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease }}
              >
                <span className="focus__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="focus__name">
                  {f.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <p className="focus__desc">{f.desc}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* ===== CTA ===== */}
        <section className="cta container">
          <Reveal>
            <p className="cta__text">
              Get in touch for web development opportunities, project
              collaborations, or professional inquiries.
            </p>
          </Reveal>
          <Link to="/contact" className="cta__link">
            <RevealLines>
              <span>
                Say <em className="text-red">hello.</em>
              </span>
            </RevealLines>
            <span className="cta__arrow" aria-hidden="true" />
          </Link>
        </section>
      </CoverSheet>
    </>
  )
}