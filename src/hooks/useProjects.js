import { details } from '../data/details'
import { detailsId, projectsId } from '../data/indonesia'
import { projects } from '../data/projects'
import useLang from './useLang'

// Data project sesuai bahasa. Mode ID: teks Inggris ditimpa teks dari indonesia.js
export default function useProjects() {
  const { lang } = useLang()
  if (lang === 'en') return { projects, details }

  return {
    projects: projects.map((p) => {
      const id = projectsId[p.slug]
      return { ...p, ...id, work: { ...p.work, ...id?.work } }
    }),
    details: Object.fromEntries(
      Object.entries(details).map(([slug, d]) => [slug, { ...d, ...detailsId[slug] }]),
    ),
  }
}
