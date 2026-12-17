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

// Gambar diambil dari folder public/images/
const heroImg = '/image/hero.webp'
const statementImg = '/image/section-2.png'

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
        <section className="grid grid-cols-[--spacing(352)_1fr] border-t border-hairline px-(--pad) pt-120 pb-108 max-lg:grid-cols-1 max-lg:gap-28 max-lg:py-64">
          <Reveal>
            <p className="mono">(01) About</p>
          </Reveal>
          <div>
            <Reveal>
              <p className="max-w-940 font-serif fs-48 leading-[1.15] max-lg:text-[length:clamp(26px,5.4vw,44px)]">
                An Information Systems, Networking, and Applications student at SMKN 2 Klaten,
                currently completing an internship at{' '}
                <em className="text-red">CV Futake Indonesia.</em>
              </p>
            </Reveal>
            <Reveal
              className="mt-50 ml-347 max-w-550 fs-15/11 leading-[1.6] text-body max-lg:mt-28 max-lg:ml-0 max-lg:fs-14"
              delay={0.15}
            >
              <p>
                Passionate about web development and information technology, and continuously
                improving technical skills through hands-on projects and real-world experience.
              </p>
              <Link
                to="/about"
                className="mt-24 inline-block border-b border-current pb-[4px] mono text-black"
              >
                More about me ↗
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="mx-(--pad) grid grid-cols-[450fr_476fr_450fr] border-t border-line px-0 max-lg:grid-cols-3 max-md:grid-cols-1">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              className="group/stat min-h-200 pt-31 not-first:border-l not-first:border-hairline not-first:pl-26 max-lg:min-h-0 max-lg:pt-24 max-lg:pb-40 max-md:not-first:border-t max-md:not-first:border-l-0 max-md:not-first:border-hairline max-md:not-first:pl-0"
              delay={i * 0.12}
            >
              <p className="font-serif fs-99 leading-none group-last/stat:italic max-lg:text-[length:clamp(60px,10vw,84px)]">
                {s.value}
              </p>
              <p className="mt-19 mono text-gray">{s.label}</p>
            </Reveal>
          ))}
        </section>

        {/* ===== SELECTED WORK ===== */}
        <section className="px-(--pad) pt-141 pb-79 max-lg:py-80">
          <div className="flex justify-between mono text-gray">
            <span>(02) Selected work</span>
            <span>{String(projects.length).padStart(2, '0')} Projects</span>
          </div>

          <RevealLines
            as="h2"
            className="mt-70 text-center font-serif fs-63 leading-[1.05] font-normal max-lg:mt-48 max-lg:text-[length:clamp(34px,7vw,60px)]"
          >
            <span>
              Explore two <em>web</em>
            </span>
            <span>
              <em>development</em> projects
            </span>
          </RevealLines>
          <Reveal>
            <p className="mx-auto mt-23 mb-89 max-w-550 text-center fs-15/11 leading-[1.6] text-gray max-lg:mx-auto max-lg:mt-18 max-lg:mb-56 max-lg:fs-14">
              Built using HTML, CSS, JavaScript, and React — featuring an interactive IoT dashboard
              and a village tourism website designed with clean layouts, responsive interfaces, and
              user-friendly navigation.
            </p>
          </Reveal>

          {/* Card bertumpuk sesuai desain; animasinya ada di ProjectCard */}
          <div className="flex flex-col gap-112 max-lg:gap-72">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} total={projects.length} />
            ))}
          </div>

          <Reveal className="mt-62 text-center">
            <Link
              to="/work"
              className="inline-block rounded-full border border-black px-31 py-16 mono fs-12/10 transition-colors duration-300 hover:bg-black hover:text-white"
            >
              View all work ↗
            </Link>
          </Reveal>
        </section>

        {/* ===== FOCUS ===== */}
        <section className="mx-(--pad) border-t border-black px-0 pt-71 pb-112 max-lg:pt-48 max-lg:pb-72">
          <div className="mb-46 flex items-end justify-between gap-32 max-md:flex-col max-md:items-start">
            <RevealLines as="h2" className="font-serif fs-72 leading-none font-normal max-lg:fs-56">
              <span>
                <sup className="mr-14 align-top mono fs-11/9">(03)</sup>Focus
              </span>
            </RevealLines>
            <Reveal>
              <p className="w-526 fs-15/11 leading-[1.6] text-gray max-lg:w-auto max-lg:max-w-380 max-lg:fs-14">
                Every website starts with clear structure. Here is what I focus on, from the first
                layout to the final line of code.
              </p>
            </Reveal>
          </div>

          <ol className="mx-auto flex w-1297 flex-col gap-46 max-lg:w-full max-lg:gap-28">
            {focus.map((f, i) => (
              <motion.li
                key={i}
                className="group/focus grid min-h-153 grid-cols-[--spacing(188)_--spacing(349)_1fr] items-center bg-paper px-64 py-42 shadow-[0_--spacing(26)_--spacing(30)_--spacing(-24)_rgba(0,0,0,0.18)] transition-shadow duration-400 hover:shadow-[0_30px_50px_-25px_rgba(0,0,0,0.3)] max-lg:min-h-0 max-lg:grid-cols-[88px_1fr] max-lg:gap-x-0 max-lg:gap-y-16 max-lg:px-24 max-lg:py-28"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease }}
              >
                <span className="font-serif fs-70 leading-none text-red transition-transform duration-500 ease-smooth group-hover/focus:translate-x-[10px] max-lg:fs-56">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="flex flex-col fs-[39.4] leading-[1.23] font-medium tracking-[-0.01em] uppercase max-lg:fs-28">
                  {f.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <p className="max-w-610 fs-15/11 leading-[1.55] text-gray max-lg:col-span-full max-lg:fs-14">
                  {f.desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* ===== CTA ===== */}
        <section className="mx-(--pad) border-t border-black px-0 pt-108 pb-76 max-lg:pt-64 max-lg:pb-48">
          <Reveal>
            <p className="max-w-470 fs-13/11 leading-[1.5] text-gray">
              Get in touch for web development opportunities, project collaborations, or
              professional inquiries.
            </p>
          </Reveal>
          <Link
            to="/contact"
            className="group/cta mt-4 inline-flex items-center font-serif fs-110 leading-[1.3] max-lg:text-[length:clamp(64px,14vw,110px)]"
          >
            <RevealLines>
              <span>
                Say <em className="text-red">hello.</em>
              </span>
            </RevealLines>
            <span
              className="relative ml-52 h-px w-108 bg-black transition-[width] duration-500 ease-smooth group-hover/cta:w-190 after:absolute after:-top-7 after:right-0 after:size-14 after:rotate-45 after:border-t after:border-r after:border-black after:content-[''] max-md:hidden"
              aria-hidden="true"
            />
          </Link>
        </section>
      </CoverSheet>
    </>
  )
}
