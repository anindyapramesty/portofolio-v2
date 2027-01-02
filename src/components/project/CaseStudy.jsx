import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ease } from '../../utils/ease'
import SensorNumber from './SensorNumber'
import CaseContents from './CaseContents'
import ScanPhoto from './ScanPhoto'
import ReadText from './ReadText'
import SignalTitle from './SignalTitle'
import ShadowTitle from './ShadowTitle'
import PhoneSignal from './PhoneSignal'
import SignalLine from './SignalLine'
import PrecastTitle from './PrecastTitle'
import PavingPhoto from './PavingPhoto'
import SlicedPhone from './SlicedPhone'
import BlockLine from './BlockLine'
import RevealLines from '../shared/RevealLines'
import ScrambleText from '../shared/ScrambleText'
import useLang from '../../hooks/useLang'

const contents = [
  { id: 'overview', label: ['Overview', 'Ringkasan'] },
  { id: 'background', label: ['Background', 'Latar belakang'] },
  { id: 'my-role', label: ['My role', 'Peran saya'] },
  { id: 'decisions', label: ['Technical decisions', 'Keputusan teknis'] },
  { id: 'features', label: ['Key features', 'Fitur utama'] },
  { id: 'result', label: ['Result', 'Hasil'] },
]

// Gaya label kecil, dipakai berulang
const label = 'mono fs-10.5/9 font-normal text-gray'

/* ===== GERAKAN ===== */
// Anak-anaknya muncul bergantian
const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const introGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

const pop = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 16 } },
}

// Sapuan merah melewati kata miring, lalu hilang
const sweep = {
  hidden: {},
  show: (i) => ({
    backgroundSize: ['0% 100%', '100% 100%', '100% 100%', '0% 100%'],
    backgroundPosition: ['0% 0%', '0% 0%', '100% 0%', '100% 0%'],
    color: ['#111111', '#111111', '#ffffff', '#ffffff', '#111111', '#111111'],
    transition: {
      duration: 1.5,
      delay: 0.5 + i * 0.25,
      times: [0, 0.35, 0.65, 1],
      ease: 'easeInOut',
      // Teks putih hanya saat kata tertutup merah sepenuhnya
      color: { duration: 1.5, delay: 0.5 + i * 0.25, times: [0, 0.35, 0.4, 0.6, 0.65, 1] },
    },
  }),
}

// Animasi berjalan sekali, saat bagiannya terlihat di layar
const onView = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.3 },
}

// Mengubah *teks* menjadi huruf miring
const rich = (text, className) =>
  text.split('*').map((part, i) =>
    i % 2 ? (
      <em key={i} className={className}>
        {part}
      </em>
    ) : (
      part
    ),
  )

// Sama seperti rich, ditambah sapuan merah
const richSweep = (text) =>
  text.split('*').map((part, i) =>
    i % 2 ? (
      <motion.em
        key={i}
        className="bg-[linear-gradient(var(--color-red),var(--color-red))] bg-size-[0%_100%] bg-no-repeat"
        variants={sweep}
        custom={i}
      >
        {part}
      </motion.em>
    ) : (
      part
    ),
  )

const twoDigits = (number) => String(number).padStart(2, '0')

// Link ke website lain. Selama alamatnya masih kosong, link tidak bisa diklik.
function ExternalLink({ href, className, children }) {
  return (
    <a href={href || undefined} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

// Setiap project punya gerakannya sendiri. Dipilih lewat "motion" di details.js
const motions = {
  signal: { Title: SignalTitle, Photo: ScanPhoto, Phone: PhoneSignal, Line: SignalLine },
  shadow: { Title: ShadowTitle, Photo: ScanPhoto, Phone: PhoneSignal, Line: SignalLine },
  precast: { Title: PrecastTitle, Photo: PavingPhoto, Phone: SlicedPhone, Line: BlockLine },
}

export default function CaseStudy({ project, detail, next, total }) {
  const { t } = useLang()
  const hasSensor = Boolean(detail.hardware) // true = project IoT
  const { Title, Photo, Phone, Line } = motions[detail.motion]
  const mobileCaption = detail.mobileCaption ?? t('Mobile view', 'Tampilan HP')

  return (
    <article className="px-(--pad)">
      {/* ===== JUDUL ===== */}
      <header className="relative border-b border-transparent pt-17">
        <div className="flex justify-between mono fs-[10.4]/9">
          <Link to="/work" className="max-lg:-my-12 max-lg:py-12">{t('← All work', '← Semua karya')}</Link>
          <ScrambleText text={`No. ${project.number} / ${twoDigits(total)}`} delay={0.2} />
          <span className="max-sm:hidden">
            <ScrambleText text={detail.label} delay={0.2} />
          </span>
        </div>

        <RevealLines
          as="p"
          className="mt-75 font-serif fs-34 leading-[1.2] italic max-lg:mt-48 max-lg:fs-28 max-sm:mt-36 max-sm:fs-22"
        >
          {detail.eyebrow}
        </RevealLines>

        <div className="flex items-end justify-between pb-24.5 max-lg:flex-col max-lg:items-start max-lg:gap-28 max-lg:pb-28">
          <Title lines={detail.title} />

          <motion.div
            className="mb-10 w-443 fs-16/11 leading-25 max-lg:w-full max-lg:max-w-443"
            variants={introGroup}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={fadeUp}>{detail.intro}</motion.p>
            <motion.div className="mt-22 flex gap-8" variants={fadeUp}>
              <ExternalLink
                href={detail.liveUrl}
                className="grid h-47 place-items-center rounded-full border border-black bg-black px-24 fs-[12.2]/9 font-normal tracking-[0.06em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black"
              >
                {t('Open website ↗', 'Buka website ↗')}
              </ExternalLink>
              {detail.codeUrl && (
                <ExternalLink
                  href={detail.codeUrl}
                  className="grid h-47 place-items-center rounded-full border border-black px-24 fs-[12.2]/9 font-normal tracking-[0.06em] uppercase transition-colors duration-300 hover:bg-black hover:text-white"
                >
                  {t('View code ↗', 'Lihat kode ↗')}
                </ExternalLink>
              )}
            </motion.div>
          </motion.div>
        </div>
        <Line position="bottom" delay={0.6} />
      </header>

      <Photo
        src={project.image}
        alt={project.title}
        className="mt-33 aspect-3/2 max-lg:mt-20"
        delay={0.7}
      />

      {/* ===== INFO SINGKAT ===== */}
      <motion.dl
        className={`grid grid-cols-4 gap-x-24 border-b border-transparent pt-19 fs-15/11 leading-18 max-lg:grid-cols-2 max-lg:gap-20 max-lg:pb-24 ${hasSensor ? 'min-h-117' : 'pb-20'}`}
        variants={group}
        {...onView}
      >
        <motion.div variants={fadeUp}>
          <dt className={label}>{t('Category', 'Kategori')}</dt>
          <dd className="mt-5">{detail.category ?? project.category}</dd>
        </motion.div>
        <motion.div variants={fadeUp}>
          <dt className={label}>{t('Role', 'Peran')}</dt>
          <dd className="mt-5 lg:whitespace-pre-line">{detail.role}</dd>
        </motion.div>
        <motion.div variants={fadeUp}>
          <dt className={label}>{t('Year', 'Tahun')}</dt>
          <dd className="mt-5">{project.year}</dd>
        </motion.div>
        <motion.div variants={fadeUp}>
          <dt className={label}>{t('Links', 'Tautan')}</dt>
          <dd className="mt-5">
            <ExternalLink href={detail.liveUrl} className="border-b border-current">
              {t('Live site', 'Website')}
            </ExternalLink>
            {detail.codeUrl && (
              <>
                {' '}
                ·{' '}
                <ExternalLink href={detail.codeUrl} className="border-b border-current">
                  GitHub
                </ExternalLink>
              </>
            )}
          </dd>
        </motion.div>
      </motion.dl>
      <div className="relative">
        <Line />
      </div>

      <div
        className={`grid grid-cols-[--spacing(387)_--spacing(909)] justify-between max-lg:grid-cols-1 max-lg:gap-48 max-lg:pt-48 ${hasSensor ? 'pt-81' : 'pt-101'}`}
      >
        {/* ===== KOLOM KIRI ===== */}
        <aside className="lg:sticky lg:top-90 lg:self-start">
          <p className={label}>
            <ScrambleText text={t('Tech', 'Teknologi')} />
          </p>
          <motion.ul
            className="mx-0 mt-11 mb-25.5 flex max-w-346 flex-wrap gap-x-8 gap-y-5 mono fs-10/9"
            variants={group}
            {...onView}
          >
            {detail.tech.map((name) => (
              <motion.li
                key={name}
                className="rounded-full border border-black px-13 py-8 transition-colors duration-300 hover:bg-black hover:text-white"
                variants={pop}
              >
                {name}
              </motion.li>
            ))}
          </motion.ul>

          <p className={label}>
            <ScrambleText text={hasSensor ? t('Hardware', 'Perangkat') : t('Deployment', 'Publikasi')} />
          </p>
          <p className="mx-0 mt-8 mb-26.5 max-w-300 fs-14/11 leading-[1.5]">
            {detail.hardware ?? detail.deployment}
          </p>

          <p className={label}>
            <ScrambleText text={t('Contents', 'Daftar isi')} />
          </p>
          <CaseContents items={contents} />
        </aside>

        {/* ===== KOLOM KANAN ===== */}
        <div>
          <section id="overview" className="scroll-mt-94">
            <h2 className={label}>
              <ScrambleText text={t('(A) Overview', '(A) Ringkasan')} />
            </h2>
            <ReadText
              text={detail.overview}
              className="mt-13 font-serif fs-[30.8] leading-40.75 tracking-[-0.011em] first-letter:float-left first-letter:w-74 first-letter:pr-12 first-letter:pb-28 first-letter:fs-92 first-letter:leading-94 max-lg:fs-25 max-lg:leading-32 max-lg:first-letter:w-66 max-lg:first-letter:pr-10 max-lg:first-letter:pb-20 max-lg:first-letter:fs-76 max-lg:first-letter:leading-75"
            />
            <motion.p
              className="mt-19 fs-16/11 leading-26.5 text-body max-lg:leading-25"
              variants={fadeUp}
              {...onView}
            >
              {detail.overviewText}
            </motion.p>
          </section>

          <div className="relative mt-73 grid grid-cols-2 gap-40 border-t border-transparent pt-28 max-lg:mt-48 max-sm:grid-cols-1">
            <Line />
            <motion.section id="background" className="scroll-mt-94" variants={group} {...onView}>
              <h2 className={label}>
                <ScrambleText text={t('(B) Background', '(B) Latar belakang')} />
              </h2>
              <motion.h3
                className="mt-20 font-serif fs-[32.9] leading-[1.2] font-normal tracking-[-0.011em]"
                variants={fadeUp}
              >
                {detail.background.title}
              </motion.h3>
              <motion.p className="mt-17 fs-15/11 leading-26 text-body" variants={fadeUp}>
                {detail.background.text}
              </motion.p>
            </motion.section>
            <motion.section id="my-role" className="scroll-mt-94" variants={group} {...onView}>
              <h2 className={label}>
                <ScrambleText text={t('(C) My role', '(C) Peran saya')} />
              </h2>
              <motion.h3
                className="mt-20 font-serif fs-[32.9] leading-[1.2] font-normal tracking-[-0.011em]"
                variants={fadeUp}
              >
                {detail.myRole.title}
              </motion.h3>
              <motion.p className="mt-17 fs-15/11 leading-26 text-body" variants={fadeUp}>
                {detail.myRole.text}
              </motion.p>
            </motion.section>
          </div>

          <motion.section
            id="decisions"
            className="relative mt-69 scroll-mt-94 border-t border-transparent pt-28 max-lg:mt-48"
            variants={group}
            {...onView}
          >
            <Line />
            <h2 className={label}>
              <ScrambleText text={t('(D) Technical decisions', '(D) Keputusan teknis')} />
            </h2>
            <motion.p
              className="mt-14 font-serif fs-[26.6] leading-36.25 tracking-[-0.011em] max-lg:fs-25 max-lg:leading-32"
              variants={fadeUp}
            >
              {richSweep(detail.decisions)}
            </motion.p>
          </motion.section>
        </div>
      </div>

      {/* ===== FITUR ===== */}
      <section id="features" className="scroll-mt-94 mt-119 max-lg:mt-64">
        <div className="relative flex justify-between border-b border-transparent pb-13.5 mono fs-10.5/9 font-normal text-gray">
          <h2 className="font-normal">
            <ScrambleText text={t('(E) Key features', '(E) Fitur utama')} />
          </h2>
          <span>{twoDigits(detail.features.length)}</span>
          <Line position="bottom" />
        </div>
        <motion.ol
          className="grid grid-cols-4 gap-x-50 max-lg:grid-cols-2 max-sm:grid-cols-1"
          variants={group}
          {...onView}
        >
          {detail.features.map((feature, i) => (
            <motion.li
              key={feature.title}
              className="group relative pt-23 pb-29 not-first:before:absolute not-first:before:inset-y-0 not-first:before:-left-25 not-first:before:w-px not-first:before:bg-rule not-first:before:content-[''] max-lg:nth-3:before:hidden max-sm:py-20 max-sm:not-first:border-t max-sm:not-first:border-rule max-sm:not-first:before:hidden"
              variants={group}
            >
              <SensorNumber value={i + 1} delay={i * 0.12} />
              <motion.h3
                className="mt-16.5 fs-18/12 leading-[1.4] font-medium uppercase"
                variants={fadeUp}
              >
                {feature.title}
              </motion.h3>
              <motion.p className="mt-6 max-w-300 fs-13/11 leading-20 text-gray" variants={fadeUp}>
                {feature.text}
              </motion.p>
            </motion.li>
          ))}
        </motion.ol>
      </section>

      {/* ===== GAMBAR ===== */}
      <div className="mt-97 grid grid-cols-[--spacing(792)_--spacing(559)] items-start justify-between max-lg:mt-64 max-lg:grid-cols-[1.4fr_1fr] max-lg:gap-20 max-sm:grid-cols-1">
        <figure>
          <Photo
            src={project.image}
            alt={`${project.title}, desktop view`}
            className="aspect-4/3"
          />
          <figcaption className="mt-8 flex justify-between mono fs-[8.8]/8 max-lg:fs-10">
            <ScrambleText text={`(A) ${detail.desktopCaption}`} />
            <span>01</span>
          </figcaption>
        </figure>
        <figure>
          <Phone
            src={detail.mobileImage ?? project.mobileImage}
            alt={`${project.title}, ${mobileCaption}`}
          />
          <figcaption className="mt-8 flex justify-between mono fs-[8.8]/8 max-lg:fs-10">
            <ScrambleText text={`(B) ${mobileCaption}`} />
            <span>02</span>
          </figcaption>
        </figure>
      </div>

      {/* ===== HASIL ===== */}
      <section
        id="result"
        className="relative mt-119 grid scroll-mt-94 grid-cols-[--spacing(387)_--spacing(909)] justify-between border-t border-transparent pt-28 pb-108 max-lg:mt-64 max-lg:grid-cols-1 max-lg:gap-20 max-lg:pt-24 max-lg:pb-64"
      >
        <Line />
        <h2 className={label}>
          <ScrambleText text={t('(F) Result', '(F) Hasil')} />
        </h2>
        <ReadText
          text={detail.result}
          className="max-w-904 font-serif fs-[36.8] leading-47 tracking-[-0.011em] max-lg:fs-30 max-lg:leading-38 max-sm:fs-26 max-sm:leading-33"
          italicClass="text-red"
        />
      </section>

      {/* ===== PROJECT BERIKUTNYA ===== */}
      <Link
        to={`/work/${next.slug}`}
        className="group mx-[calc(var(--pad)_*_-1)] block bg-sand px-(--pad) pt-47 pb-54"
      >
        <div className={`flex justify-between ${label}`}>
          <ScrambleText text={`${t('Next project', 'Project berikutnya')} — No. ${next.number}`} />
          <ScrambleText text={next.work.label} />
        </div>
        <div className="mt-26 flex items-center justify-between gap-24 max-sm:flex-col max-sm:items-start">
          <RevealLines
            as="p"
            className="max-w-900 font-serif fs-92 leading-87.75 tracking-[-0.02em] max-lg:text-[length:min(11vw,80px)] max-lg:leading-none"
          >
            <>{rich(detail.nextTitle, 'transition-colors duration-400 group-hover:text-red')}</>
          </RevealLines>
          <ScanPhoto
            src={next.image}
            alt=""
            className="aspect-260/175 w-260 flex-none origin-top-right transition-[scale] duration-700 ease-smooth group-hover:scale-108 max-sm:w-full"
          />
        </div>
      </Link>
    </article>
  )
}