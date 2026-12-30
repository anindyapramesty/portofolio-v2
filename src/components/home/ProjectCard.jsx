import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ease } from '../../utils/ease'
import useLang from '../../hooks/useLang'

const pad = (n) => String(n).padStart(2, '0')

// ===== Animasi card (berjalan sekali saat card masuk layar) =====
const card = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
}

// Gambar kiri terbuka dari kiri ke kanan
const mediaWipe = {
  hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease } },
}

// Gambar sedikit zoom-out saat terbuka
const mediaZoom = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.6, ease } },
}

// Panel kanan muncul dari kanan
const panelIn = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.25, ease } },
}

// Isi panel kanan muncul bergantian
const itemUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export default function ProjectCard({ project, total }) {
  const { t } = useLang()
  const p = project

  return (
    <motion.article
      className="group/card mx-auto w-1160 max-lg:w-full"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.p className="mb-15 text-right mono text-gray" variants={itemUp}>
        {p.number} / {pad(total)}
      </motion.p>

      <div className="grid aspect-942/666 grid-cols-2 overflow-clip shadow-[0_--spacing(30)_--spacing(60)_--spacing(-30)_rgba(0,0,0,0.25)] group-first/card:aspect-942/633 group-first/card:grid-cols-[441fr_501fr] max-lg:aspect-auto max-lg:grid-cols-1 max-lg:group-first/card:aspect-auto max-lg:group-first/card:grid-cols-1">
        {/* Kiri: gambar besar */}
        <motion.div className="relative overflow-hidden max-lg:aspect-4/3" variants={mediaWipe}>
          <motion.div className="absolute inset-0" variants={mediaZoom}>
            <img
              src={p.image}
              alt={p.title}
              className="size-full object-cover transition-transform duration-800 ease-smooth group-hover/card:scale-104"
            />
          </motion.div>
          <span className="absolute bottom-16 left-28 font-serif fs-95 leading-none text-white max-lg:fs-72">
            {p.number}
          </span>
          <span className="absolute right-28 bottom-28 text-right mono text-white">
            {p.tag}
            <br />
            {p.year}
          </span>
        </motion.div>

        {/* Kanan: info */}
        <motion.div className="bg-cream px-36 py-35 max-lg:p-24" variants={panelIn}>
          <motion.div className="flex h-full flex-col" variants={card}>
            <motion.div
              className="mb-16 flex justify-between border-b border-line pb-8 mono text-gray"
              variants={itemUp}
            >
              <span>
                {p.number} — {pad(total)}
              </span>
              <span>{p.tag}</span>
            </motion.div>

            <motion.div variants={itemUp}>
              {p.eyebrow && <p className="mt-11 font-serif fs-24 italic">{p.eyebrow}</p>}
              <h3 className="font-serif fs-[44.6] leading-[1.05] font-normal group-first/card:fs-[52.8] max-lg:text-[length:clamp(30px,6vw,44px)] max-lg:group-first/card:text-[length:clamp(30px,6vw,44px)]">
                {p.title}
              </h3>
            </motion.div>

            <motion.p
              className="mt-19 border-b border-line pr-24 pb-27 fs-14/11 leading-[1.535] text-body first-letter:float-left first-letter:pr-8 first-letter:font-serif first-letter:fs-50 first-letter:leading-[0.85] first-letter:text-black"
              variants={itemUp}
            >
              {p.description}
            </motion.p>

            <motion.dl className="mt-12 grid grid-cols-3 gap-12 fs-12/10" variants={itemUp}>
              <div>
                <dt className="mb-4 mono fs-9/8 text-gray">{t('Category', 'Kategori')}</dt>
                <dd>{p.category}</dd>
              </div>
              <div>
                <dt className="mb-4 mono fs-9/8 text-gray">Stack</dt>
                <dd>{p.stack}</dd>
              </div>
              <div>
                <dt className="mb-4 mono fs-9/8 text-gray">{t('Year', 'Tahun')}</dt>
                <dd>{p.year}</dd>
              </div>
            </motion.dl>

            <motion.div className="mt-22 grid grid-cols-2 gap-12" variants={itemUp}>
              <figure>
                <img
                  src={p.image}
                  alt=""
                  className="aspect-4/5 w-full object-cover"
                  style={{ objectPosition: p.thumbPosition }}
                />
                <figcaption className="mt-5 flex justify-between mono fs-9/8">
                  <span>(A)</span>
                  <span>Desktop</span>
                </figcaption>
              </figure>
              <figure>
                {p.mobileImage ? (
                  <img
                    src={p.mobileImage}
                    alt=""
                    className="aspect-4/5 w-full object-cover object-top"
                  />
                ) : (
                  <div className="grid aspect-4/5 w-full place-items-center bg-placeholder object-cover fs-11 text-gray">
                    {t('Mobile screenshot', 'Tampilan HP')}
                  </div>
                )}
                <figcaption className="mt-5 flex justify-between mono fs-9/8">
                  <span>(B)</span>
                  <span>{t('Mobile', 'HP')}</span>
                </figcaption>
              </figure>
            </motion.div>

            <motion.div
              className="mt-22 flex items-center justify-between gap-16 max-md:flex-col max-md:items-start"
              variants={itemUp}
            >
              <p className="font-serif fs-17 italic">{p.tagline}</p>
              <Link
                to={`/work/${p.slug}`}
                className="inline-block border-b border-current pb-[4px] mono"
              >
                {t('View case study ↗', 'Lihat studi kasus ↗')}
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  )
}
