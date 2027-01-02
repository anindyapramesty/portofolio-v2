import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ease } from '../../utils/ease'
import useLang from '../../hooks/useLang'

// Isi kartu muncul bergantian saat kartu masuk layar
const card = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
}

// Foto terbuka dari bawah ke atas
const photo = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease } },
}

const itemUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

// Kartu minimalis: satu foto, judul, satu kalimat, dan link. Seluruh kartu bisa diklik.
export default function ProjectCard({ project }) {
  const { t } = useLang()
  const p = project

  return (
    <motion.article initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <Link
        to={`/work/${p.slug}`}
        className="group/card grid grid-cols-[--spacing(800)_1fr] items-center gap-80 max-lg:grid-cols-1 max-lg:gap-20"
      >
        <motion.div className="aspect-3/2 overflow-hidden" variants={photo}>
          <img
            src={p.image}
            alt=""
            className="size-full object-cover transition-transform duration-800 ease-smooth group-hover/card:scale-104"
          />
        </motion.div>

        <motion.div variants={card}>
          <motion.p className="mono text-gray" variants={itemUp}>
            {p.category} — {p.year}
          </motion.p>
          <motion.h3
            className="mt-16 font-serif fs-48 leading-[1.08] font-normal text-balance transition-colors duration-300 group-hover/card:text-red max-lg:mt-10 max-lg:text-[length:clamp(30px,6vw,44px)]"
            variants={itemUp}
          >
            {p.title}
          </motion.h3>
          <motion.p
            className="mt-18 max-w-420 fs-15/11 leading-[1.6] text-gray max-lg:mt-12 max-lg:fs-14"
            variants={itemUp}
          >
            {p.description}
          </motion.p>
          <motion.span
            className="mt-28 inline-block border-b border-current pb-[4px] mono max-lg:mt-18"
            variants={itemUp}
          >
            {t('View case study ↗', 'Lihat studi kasus ↗')}
          </motion.span>
        </motion.div>
      </Link>
    </motion.article>
  )
}
