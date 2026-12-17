import { Link } from 'react-router-dom'
import SensorNumber from './SensorNumber'
import CaseContents from './CaseContents'
import ScanPhoto from './ScanPhoto'
import ReadText from './ReadText'

const contents = [
  { id: 'overview', label: 'Overview' },
  { id: 'background', label: 'Background' },
  { id: 'my-role', label: 'My role' },
  { id: 'decisions', label: 'Technical decisions' },
  { id: 'features', label: 'Key features' },
  { id: 'result', label: 'Result' },
]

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

const twoDigits = (number) => String(number).padStart(2, '0')

// Link ke website lain. Selama alamatnya masih kosong, link tidak bisa diklik.
function ExternalLink({ href, className, children }) {
  return (
    <a href={href || undefined} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function CaseStudy({ project, detail, next, total }) {
  return (
    <article className="px-(--pad)">
      {/* ===== JUDUL ===== */}
      <header className="border-b border-black pt-17">
        <div className="flex justify-between mono fs-[10.4]/9">
          <Link to="/work">← All work</Link>
          <span>
            No. {project.number} / {twoDigits(total)}
          </span>
          <span className="max-sm:hidden">{detail.label}</span>
        </div>

        <p className="mt-75 font-serif fs-34 leading-[1.2] italic max-lg:mt-48 max-lg:fs-28">
          {detail.eyebrow}
        </p>

        <div className="flex items-end justify-between pb-25.5 max-lg:flex-col max-lg:items-start max-lg:gap-28 max-lg:pb-28">
          <h1 className="mt-10 font-serif fs-158 leading-140 font-normal tracking-[-0.035em] max-lg:text-[length:min(19.5vw,150px)] max-lg:leading-[0.9]">
            {detail.title.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </h1>

          <div className="mb-8.5 w-443 fs-16/11 leading-25 max-lg:w-full max-lg:max-w-443">
            <p>{detail.intro}</p>
            <div className="mt-22 flex gap-9">
              <ExternalLink
                href={detail.liveUrl}
                className="grid h-47 place-items-center rounded-full border border-black bg-black px-23 fs-[12.2]/9 font-normal tracking-[0.06em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black"
              >
                Open website ↗
              </ExternalLink>
              <ExternalLink
                href={detail.codeUrl}
                className="grid h-47 place-items-center rounded-full border border-black px-23 fs-[12.2]/9 font-normal tracking-[0.06em] uppercase transition-colors duration-300 hover:bg-black hover:text-white"
              >
                View code ↗
              </ExternalLink>
            </div>
          </div>
        </div>
      </header>

      <ScanPhoto
        src={project.image}
        alt={project.title}
        className="mt-33 aspect-3/2 max-lg:mt-20"
        delay={0.7}
      />

      {/* ===== INFO SINGKAT ===== */}
      <dl className="grid min-h-117 grid-cols-4 gap-x-24 border-b border-black pt-20 fs-15/11 leading-18 max-lg:grid-cols-2 max-lg:gap-20 max-lg:pb-24">
        <div>
          <dt className="mono fs-10.5/9 font-normal text-gray">Category</dt>
          <dd className="mt-6">{project.category}</dd>
        </div>
        <div>
          <dt className="mono fs-10.5/9 font-normal text-gray">Role</dt>
          <dd className="mt-6">{detail.role}</dd>
        </div>
        <div>
          <dt className="mono fs-10.5/9 font-normal text-gray">Year</dt>
          <dd className="mt-6">{project.year}</dd>
        </div>
        <div>
          <dt className="mono fs-10.5/9 font-normal text-gray">Links</dt>
          <dd className="mt-6">
            <ExternalLink href={detail.liveUrl} className="border-b border-current">
              Live site
            </ExternalLink>{' '}
            ·{' '}
            <ExternalLink href={detail.codeUrl} className="border-b border-current">
              GitHub
            </ExternalLink>
          </dd>
        </div>
      </dl>

      <div className="grid grid-cols-[--spacing(387)_--spacing(909)] justify-between pt-81 max-lg:grid-cols-1 max-lg:gap-48 max-lg:pt-48">
        {/* ===== KOLOM KIRI ===== */}
        <aside className="lg:sticky lg:top-90 lg:self-start">
          <p className="mono fs-10.5/9 font-normal text-gray">Tech</p>
          <ul className="mx-0 mt-11 mb-23.5 flex max-w-346 flex-wrap gap-x-8 gap-y-7 mono fs-10/9">
            {detail.tech.map((name) => (
              <li key={name} className="rounded-full border border-black px-13 py-8">
                {name}
              </li>
            ))}
          </ul>

          <p className="mono fs-10.5/9 font-normal text-gray">Hardware</p>
          <p className="mx-0 mt-7 mb-26.5 fs-14/11 leading-[1.5]">{detail.hardware}</p>

          <p className="mono fs-10.5/9 font-normal text-gray">Contents</p>
          <CaseContents items={contents} />
        </aside>

        {/* ===== KOLOM KANAN ===== */}
        <div>
          <section id="overview" className="scroll-mt-94">
            <h2 className="mono fs-10.5/9 font-normal text-gray">(A) Overview</h2>
            <ReadText
              text={detail.overview}
              className="mt-15 font-serif fs-[30.9] leading-40.75 tracking-[-0.011em] first-letter:float-left first-letter:w-79 first-letter:pr-16 first-letter:pb-28 first-letter:fs-95 first-letter:leading-94 max-lg:fs-25 max-lg:leading-32 max-lg:first-letter:w-66 max-lg:first-letter:pr-10 max-lg:first-letter:pb-20 max-lg:first-letter:fs-76 max-lg:first-letter:leading-75"
            />
            <p className="mt-18 fs-16/11 leading-26.5 text-body max-lg:leading-25">
              {detail.overviewText}
            </p>
          </section>

          <div className="mt-72 grid grid-cols-2 gap-40 border-t border-black pt-28 max-lg:mt-48 max-sm:grid-cols-1">
            <section id="background" className="scroll-mt-94">
              <h2 className="mono fs-10.5/9 font-normal text-gray">(B) Background</h2>
              <h3 className="mt-20 font-serif fs-[32.9] leading-[1.2] font-normal tracking-[-0.011em]">
                {detail.background.title}
              </h3>
              <p className="mt-17 fs-15/11 leading-26 text-body">{detail.background.text}</p>
            </section>
            <section id="my-role" className="scroll-mt-94">
              <h2 className="mono fs-10.5/9 font-normal text-gray">(C) My role</h2>
              <h3 className="mt-20 font-serif fs-[32.9] leading-[1.2] font-normal tracking-[-0.011em]">
                {detail.myRole.title}
              </h3>
              <p className="mt-17 fs-15/11 leading-26 text-body">{detail.myRole.text}</p>
            </section>
          </div>

          <section id="decisions" className="scroll-mt-94 mt-69 border-t border-black pt-28 max-lg:mt-48">
            <h2 className="mono fs-10.5/9 font-normal text-gray">(D) Technical decisions</h2>
            <p className="mt-14 font-serif fs-26.5 leading-36.25 tracking-[-0.011em] max-lg:fs-25 max-lg:leading-32">
              {rich(detail.decisions)}
            </p>
          </section>
        </div>
      </div>

      {/* ===== FITUR ===== */}
      <section id="features" className="scroll-mt-94 mt-119 max-lg:mt-64">
        <div className="flex justify-between border-b border-black pb-13.5 mono fs-10.5/9 font-normal text-gray">
          <h2 className="font-normal">(E) Key features</h2>
          <span>{twoDigits(detail.features.length)}</span>
        </div>
        <ol className="grid grid-cols-4 gap-x-50 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {detail.features.map((feature, i) => (
            <li
              key={feature.title}
              className="group relative pt-22 pb-30 not-first:before:absolute not-first:before:inset-y-0 not-first:before:-left-25 not-first:before:w-px not-first:before:bg-rule not-first:before:content-[''] max-lg:nth-3:before:hidden max-sm:py-20 max-sm:not-first:border-t max-sm:not-first:border-rule max-sm:not-first:before:hidden"
            >
              <SensorNumber value={i + 1} delay={i * 0.12} />
              <h3 className="mt-15.5 fs-18/12 leading-[1.4] font-medium uppercase">
                {feature.title}
              </h3>
              <p className="mt-7 max-w-290 fs-13/11 leading-20 text-gray">{feature.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ===== GAMBAR ===== */}
      <div className="mt-97 grid grid-cols-[--spacing(792)_--spacing(559)] items-start justify-between max-lg:mt-64 max-lg:grid-cols-[1.4fr_1fr] max-lg:gap-20 max-sm:grid-cols-1">
        <figure>
          <ScanPhoto
            src={project.image}
            alt={`${project.title}, desktop view`}
            className="aspect-4/3"
/>
          <figcaption className="mt-8 flex justify-between mono fs-[8.8]/9">
            <span>(A) {detail.desktopCaption}</span>
            <span>01</span>
          </figcaption>
        </figure>
        <figure>
          <div className="grid aspect-3/4 place-items-center bg-sand">
            <img
              src={project.mobileImage}
              alt={`${project.title}, mobile view`}
              className="h-620 w-auto rounded-[--spacing(24)] max-lg:h-auto max-lg:w-[50%]"
            />
          </div>
          <figcaption className="mt-8 flex justify-between mono fs-[8.8]/9">
            <span>(B) Mobile view</span>
            <span>02</span>
          </figcaption>
        </figure>
      </div>

      {/* ===== HASIL ===== */}
      <section
        id="result"
        className="scroll-mt-94 mt-119 grid grid-cols-[--spacing(387)_--spacing(909)] justify-between border-t border-black pt-28 pb-108 max-lg:mt-64 max-lg:grid-cols-1 max-lg:gap-20 max-lg:pt-24 max-lg:pb-64"
      >
        <h2 className="mono fs-10.5/9 font-normal text-gray">(F) Result</h2>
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
        <div className="flex justify-between mono fs-10.5/9 font-normal text-gray">
          <span>Next project — No. {next.number}</span>
          <span>{next.work.label}</span>
        </div>
        <div className="mt-26 flex items-start justify-between gap-24 max-sm:flex-col">
          <p className="max-w-900 font-serif fs-92 leading-87.75 tracking-[-0.02em] max-lg:text-[length:min(11vw,80px)] max-lg:leading-none">
            {rich(detail.nextTitle)}
          </p>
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