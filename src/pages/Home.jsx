import { Link } from 'react-router-dom'
import Hero from '../components/home/Hero'
import CoverSheet from '../components/home/CoverSheet'
import ProjectCard from '../components/home/ProjectCard'
import Reveal from '../components/shared/Reveal'
import DrawSection from '../components/about/DrawSection'
import StepCard from '../components/about/StepCard'
import RevealLines from '../components/shared/RevealLines'
import useLang from '../hooks/useLang'
import useProjects from '../hooks/useProjects'

// Gambar diambil dari folder public/images/
const heroImg = '/image/home/hero.webp'

const skills = [
  { text: 'HTML' },
  { text: 'CSS', italic: true },
  { text: 'JavaScript' },
  { text: 'React', italic: true },
  { text: 'MySQL' },
  { text: 'PHP', italic: true },
]

const stats = [
  { value: '03', label: ['Projects built', 'Project yang dibuat'] },
  { value: '06', label: ['Tools I use', 'Tools yang dipakai'] },
  { value: '2023', label: ['Started learning to code', 'Mulai belajar coding'] },
]

const focus = [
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

export default function Home() {
  const { t } = useLang()
  const { projects } = useProjects()

  return (
    <>
      {/* ===== HERO ===== */}
      <Hero image={heroImg} skills={skills} />

      {/* Semua section di bawah ini naik menutupi hero (efek tirai) */}
      <CoverSheet>

        {/* ===== ABOUT INTRO ===== */}
        <section id="about-intro" className="grid grid-cols-[--spacing(352)_1fr] px-(--pad) pt-120 pb-108 max-lg:grid-cols-1 max-lg:gap-28 max-lg:py-64">
          <Reveal>
            <p className="mono">{t('(01) About', '(01) Tentang')}</p>
          </Reveal>
          <div>
            <Reveal>
              <p className="max-w-940 font-serif fs-48 leading-[1.15] max-lg:text-[clamp(26px,5.4vw,44px)]">
                {t(
                  'An Information Systems, Networking, and Applications student at SMKN 2 Klaten, currently completing an internship at',
                  'Siswa Sistem Informasi, Jaringan, dan Aplikasi di SMKN 2 Klaten yang sedang magang di',
                )}{' '}
                <em className="text-red">CV Futake Indonesia.</em>
              </p>
            </Reveal>
            <Reveal
              className="mt-50 ml-347 max-w-550 fs-15/11 leading-[1.6] text-body max-lg:mt-28 max-lg:ml-0 max-lg:fs-14"
              delay={0.15}
            >
              <p>
                {t(
                  'Passionate about web development and information technology, and continuously improving technical skills through hands-on projects and real-world experience.',
                  'Tertarik pada pengembangan web dan teknologi informasi, serta terus mengasah kemampuan teknis lewat project dan pengalaman kerja nyata.',
                )}
              </p>
              <Link
                to="/about"
                className="mt-24 inline-block border-b border-current pb-[4px] mono text-black"
              >
                {t('More about me ↗', 'Selengkapnya tentang saya ↗')}
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="mx-(--pad) grid grid-cols-[450fr_476fr_450fr] border-t border-line px-0 max-lg:grid-cols-3 max-md:grid-cols-1">
          {stats.map((s, i) => (
            <Reveal
              key={s.value}
              className="group/stat min-h-200 pt-31 not-first:border-l not-first:border-hairline not-first:pl-26 max-lg:min-h-0 max-lg:pt-24 max-lg:pb-40 max-md:not-first:border-t max-md:not-first:border-l-0 max-md:not-first:border-hairline max-md:not-first:pl-0"
              delay={i * 0.12}
            >
              <p className="font-serif fs-99 leading-none group-last/stat:italic max-lg:text-[clamp(60px,10vw,84px)]">
                {s.value}
              </p>
              <p className="mt-19 mono text-gray">{t(...s.label)}</p>
            </Reveal>
          ))}
        </section>

        {/* ===== SELECTED WORK ===== */}
        <section className="px-(--pad) pt-141 pb-79 max-lg:py-80">
          <div className="flex justify-between mono text-gray">
            <span>{t('(02) Selected work', '(02) Karya pilihan')}</span>
            <span>{String(projects.length).padStart(2, '0')} {t('Projects', 'Project')}</span>
          </div>

          <RevealLines
            as="h2"
            className="mt-70 text-center font-serif fs-63 leading-[1.05] font-normal max-lg:mt-48 max-lg:text-[clamp(34px,7vw,60px)]"
          >
            <span>
              {t(
                <>
                  Explore three <em>web</em>
                </>,
                <>
                  Lihat tiga <em>project</em>
                </>,
              )}
            </span>
            <span>
              {t(
                <>
                  <em>development</em> projects
                </>,
                <>
                  <em>pengembangan</em> web
                </>,
              )}
            </span>
          </RevealLines>
          <Reveal>
            <p className="mx-auto mt-23 mb-89 max-w-550 text-center fs-15/11 leading-[1.6] text-gray max-lg:mx-auto max-lg:mt-18 max-lg:mb-56 max-lg:fs-14">
              {t(
                'Built using HTML, CSS, JavaScript, React, and WordPress — featuring an interactive IoT dashboard, a village tourism website, and product category pages sliced during my internship.',
                'Dibuat dengan HTML, CSS, JavaScript, React, dan WordPress: dasbor IoT interaktif, website desa wisata, dan halaman kategori produk yang saya slicing saat magang.',
              )}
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
              {t('View all work ↗', 'Lihat semua karya ↗')}
            </Link>
          </Reveal>
        </section>

                {/* ===== FOCUS ===== (kartunya sama dengan "How I build" di About) */}
        <DrawSection className="pt-66 pb-110 max-md:pt-48 max-md:pb-72">
          <p className="mono">{t('(03) Web development', '(03) Pengembangan web')}</p>
          <div className="flex items-end justify-between gap-32 max-md:flex-col max-md:items-start max-md:gap-16">
            <RevealLines
              as="h2"
              className="font-serif fs-[99.4] leading-tight font-normal max-lg:fs-64 max-md:text-[clamp(40px,12.5vw,56px)]"
            >
              <em className="text-red">{t('Focus', 'Fokus')}</em>
            </RevealLines>
            <Reveal>
              <p className="w-526 pb-22 fs-15/11 leading-[1.6] text-gray max-lg:w-auto max-lg:max-w-380 max-lg:fs-14 max-md:pb-0">
                {t(
                  'Every website starts with clear structure. Here is what I focus on, from the first layout to the final line of code.',
                  'Setiap website dimulai dari struktur yang jelas. Inilah fokus saya, dari tata letak pertama sampai baris kode terakhir.',
                )}
              </p>
            </Reveal>
          </div>
          <ol className="mx-auto mt-48 mb-0 flex w-[94.4%] flex-col gap-49 max-md:mt-28 max-md:w-full max-md:gap-28">
            {focus.map((f, i) => (
              <StepCard
                key={i}
                number={String(i + 1).padStart(2, '0')}
                title={t(...f.title)}
                desc={t(...f.desc)}
              />
            ))}
          </ol>
        </DrawSection>

        {/* ===== CTA ===== */}
        <section className="mx-(--pad) border-t border-black px-0 pt-108 pb-76 max-lg:pt-64 max-lg:pb-48">
          <Reveal>
            <p className="max-w-470 fs-13/11 leading-normal text-gray">
              {t(
                'Get in touch for web development opportunities, project collaborations, or professional inquiries.',
                'Hubungi saya untuk peluang pengembangan web, kerja sama project, atau keperluan profesional.',
              )}
            </p>
          </Reveal>
          <Link
            to="/contact"
            className="group/cta mt-4 inline-flex items-center font-serif fs-110 leading-[1.3] max-lg:text-[clamp(64px,14vw,110px)]"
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
