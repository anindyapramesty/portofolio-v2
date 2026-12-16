import { Link, useParams } from 'react-router-dom'
import { details } from '../data/details'
import { projects } from '../data/projects'
import CaseStudy from './CaseStudy'
import './Placeholder.css'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  if (!project) {
    return (
      <section className="page container">
        <h1 className="page__title">Project tidak ditemukan.</h1>
        <Link to="/work" className="mono link-underline">
          ← Kembali ke Work
        </Link>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const detail = details[slug]

  if (detail) {
    return <CaseStudy project={project} detail={detail} next={next} total={projects.length} />
  }

  // Tampilan sementara untuk project yang desain detailnya belum dibuat
  return (
    <article className="page container">
      <Link to="/work" className="mono link-underline">
        ← All work
      </Link>

      <div className="page__row mono" style={{ marginTop: 40 }}>
        <span>
          {project.number} / {String(projects.length).padStart(2, '0')}
        </span>
        <span>{project.tag}</span>
      </div>

      {project.eyebrow && <p className="detail__eyebrow">{project.eyebrow}</p>}
      <h1 className="page__title">{project.title}</h1>

      <img src={project.image} alt={project.title} className="detail__cover" />

      <dl className="detail__meta">
        <div>
          <dt className="mono">Category</dt>
          <dd>{project.category}</dd>
        </div>
        <div>
          <dt className="mono">Stack</dt>
          <dd>{project.stack}</dd>
        </div>
        <div>
          <dt className="mono">Year</dt>
          <dd>{project.year}</dd>
        </div>
      </dl>

      <p className="page__lead">{project.description}</p>
      <p className="detail__tagline">{project.tagline}</p>

      <Link to={`/work/${next.slug}`} className="detail__next">
        <span className="mono">Next project</span>
        <span className="detail__next-title">{next.title} →</span>
      </Link>
    </article>
  )
}