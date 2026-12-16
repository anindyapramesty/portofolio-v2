import { Link } from 'react-router-dom'
import './CaseStudy.css'

const contents = [
  { id: 'overview', label: 'Overview' },
  { id: 'background', label: 'Background' },
  { id: 'my-role', label: 'My role' },
  { id: 'decisions', label: 'Technical decisions' },
  { id: 'features', label: 'Key features' },
  { id: 'result', label: 'Result' },
]

// Mengubah *teks* menjadi huruf miring
const rich = (text) =>
  text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))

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
    <article className="case">
      {/* ===== JUDUL ===== */}
      <header className="case-hero">
        <div className="case-hero__labels mono">
          <Link to="/work">← All work</Link>
          <span>
            No. {project.number} / {twoDigits(total)}
          </span>
          <span>{detail.label}</span>
        </div>

        <p className="case-hero__eyebrow">{detail.eyebrow}</p>

        <div className="case-hero__row">
          <h1 className="case-hero__title">
            {detail.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>

          <div className="case-hero__side">
            <p>{detail.intro}</p>
            <div className="case-hero__buttons">
              <ExternalLink href={detail.liveUrl} className="case-button case-button--dark">
                Open website ↗
              </ExternalLink>
              <ExternalLink href={detail.codeUrl} className="case-button">
                View code ↗
              </ExternalLink>
            </div>
          </div>
        </div>
      </header>

      <img src={project.image} alt={project.title} className="case-cover" />

      {/* ===== INFO SINGKAT ===== */}
      <dl className="case-meta">
        <div>
          <dt className="case-label mono">Category</dt>
          <dd>{project.category}</dd>
        </div>
        <div>
          <dt className="case-label mono">Role</dt>
          <dd>{detail.role}</dd>
        </div>
        <div>
          <dt className="case-label mono">Year</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt className="case-label mono">Links</dt>
          <dd>
            <ExternalLink href={detail.liveUrl}>Live site</ExternalLink> ·{' '}
            <ExternalLink href={detail.codeUrl}>GitHub</ExternalLink>
          </dd>
        </div>
      </dl>

      <div className="case-body">
        {/* ===== KOLOM KIRI ===== */}
        <aside className="case-aside">
          <p className="case-label mono">Tech</p>
          <ul className="case-tech mono">
            {detail.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>

          <p className="case-label mono">Hardware</p>
          <p className="case-aside__text">{detail.hardware}</p>

          <p className="case-label mono">Contents</p>
          <ol className="case-contents">
            {contents.map((item, i) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  ({'ABCDEF'[i]}) {item.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        {/* ===== KOLOM KANAN ===== */}
        <div className="case-text">
          <section id="overview">
            <h2 className="case-label mono">(A) Overview</h2>
            <p className="case-overview">{detail.overview}</p>
            <p className="case-overview__text">{detail.overviewText}</p>
          </section>

          <div className="case-columns">
            <section id="background">
              <h2 className="case-label mono">(B) Background</h2>
              <h3>{detail.background.title}</h3>
              <p>{detail.background.text}</p>
            </section>
            <section id="my-role">
              <h2 className="case-label mono">(C) My role</h2>
              <h3>{detail.myRole.title}</h3>
              <p>{detail.myRole.text}</p>
            </section>
          </div>

          <section id="decisions" className="case-decisions">
            <h2 className="case-label mono">(D) Technical decisions</h2>
            <p>{rich(detail.decisions)}</p>
          </section>
        </div>
      </div>

      {/* ===== FITUR ===== */}
      <section id="features" className="case-features">
        <div className="case-features__head case-label mono">
          <h2>(E) Key features</h2>
          <span>{twoDigits(detail.features.length)}</span>
        </div>
        <ol className="case-features__list">
          {detail.features.map((feature, i) => (
            <li key={feature.title}>
              <span className="case-features__number">{twoDigits(i + 1)}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ===== GAMBAR ===== */}
      <div className="case-gallery">
        <figure>
          <img src={project.image} alt={`${project.title}, desktop view`} />
          <figcaption className="mono">
            <span>(A) {detail.desktopCaption}</span>
            <span>01</span>
          </figcaption>
        </figure>
        <figure>
          <div className="case-gallery__mobile">
            <img src={project.mobileImage} alt={`${project.title}, mobile view`} />
          </div>
          <figcaption className="mono">
            <span>(B) Mobile view</span>
            <span>02</span>
          </figcaption>
        </figure>
      </div>

      {/* ===== HASIL ===== */}
      <section id="result" className="case-result">
        <h2 className="case-label mono">(F) Result</h2>
        <p>{rich(detail.result)}</p>
      </section>

      {/* ===== PROJECT BERIKUTNYA ===== */}
      <Link to={`/work/${next.slug}`} className="case-next">
        <div className="case-next__labels case-label mono">
          <span>Next project — No. {next.number}</span>
          <span>{next.work.label}</span>
        </div>
        <div className="case-next__row">
          <p className="case-next__title">{rich(detail.nextTitle)}</p>
          <img src={next.image} alt="" />
        </div>
      </Link>
    </article>
  )
}