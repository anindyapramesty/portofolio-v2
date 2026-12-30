import { Link, useParams } from 'react-router-dom'
import useLang from '../hooks/useLang'
import useProjects from '../hooks/useProjects'
import CaseStudy from '../components/project/CaseStudy'

export default function ProjectDetail() {
  const { t } = useLang()
  const { projects, details } = useProjects()
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  if (!project) {
    return (
      <section className="px-(--pad) pt-[80px] pb-[120px]">
        <h1 className="mt-[24px] mb-[40px] font-serif text-[length:clamp(48px,7vw,96px)] leading-[1.05] font-normal">
          {t('Project not found.', 'Project tidak ditemukan.')}
        </h1>
        <Link to="/work" className="inline-block border-b border-current pb-[4px] mono">
          {t('← Back to Work', '← Kembali ke Karya')}
        </Link>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const detail = details[slug]

  if (detail) {
       return <CaseStudy key={slug} project={project} detail={detail} next={next} total={projects.length} />
  }

  // Tampilan sementara untuk project yang desain detailnya belum dibuat
  return (
    <article className="px-(--pad) pt-[80px] pb-[120px]">
      <Link to="/work" className="inline-block border-b border-current pb-[4px] mono">
        ← All work
      </Link>

      <div className="mt-[40px] flex justify-between mono text-gray">
        <span>
          {project.number} / {String(projects.length).padStart(2, '0')}
        </span>
        <span>{project.tag}</span>
      </div>

      {project.eyebrow && (
        <p className="mt-[32px] mb-[-16px] font-serif text-[22px] italic">{project.eyebrow}</p>
      )}
      <h1 className="mt-[24px] mb-[40px] font-serif text-[length:clamp(48px,7vw,96px)] leading-[1.05] font-normal">
        {project.title}
      </h1>

      <img
        src={project.image}
        alt={project.title}
        className="mb-[40px] aspect-16/9 w-full object-cover"
      />

      <dl className="mb-[40px] grid grid-cols-3 gap-[24px] border-y border-line py-[24px] text-[14px] max-md:grid-cols-1">
        <div>
          <dt className="mb-[6px] mono text-gray">Category</dt>
          <dd>{project.category}</dd>
        </div>
        <div>
          <dt className="mb-[6px] mono text-gray">Stack</dt>
          <dd>{project.stack}</dd>
        </div>
        <div>
          <dt className="mb-[6px] mono text-gray">Year</dt>
          <dd>{project.year}</dd>
        </div>
      </dl>

      <p className="mb-[32px] max-w-[820px] font-serif text-[length:clamp(22px,2.6vw,34px)] leading-[1.2]">
        {project.description}
      </p>
      <p className="font-serif text-[20px] text-red italic">{project.tagline}</p>

      <Link
        to={`/work/${next.slug}`}
        className="mt-[80px] flex flex-col gap-[8px] border-t border-line pt-[32px]"
      >
        <span className="mono">Next project</span>
        <span className="font-serif text-[length:clamp(28px,4vw,48px)]">{next.title} →</span>
      </Link>
    </article>
  )
}
