import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ease } from './animation/ease'
import './ProjectCard.css'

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
  const p = project

  return (
    <motion.article
      className="pcard"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.p className="mono pcard__count" variants={itemUp}>
        {p.number} / {pad(total)}
      </motion.p>

      <div className="pcard__inner">
        {/* Kiri: gambar besar */}
        <motion.div className="pcard__media" variants={mediaWipe}>
          <motion.div className="pcard__zoom" variants={mediaZoom}>
            <img src={p.image} alt={p.title} />
          </motion.div>
          <span className="pcard__num">{p.number}</span>
          <span className="mono pcard__media-tag">
            {p.tag}
            <br />
            {p.year}
          </span>
        </motion.div>

        {/* Kanan: info */}
        <motion.div className="pcard__body" variants={panelIn}>
          <motion.div className="pcard__body-inner" variants={card}>
            <motion.div className="pcard__head mono" variants={itemUp}>
              <span>
                {p.number} — {pad(total)}
              </span>
              <span>{p.tag}</span>
            </motion.div>

            <motion.div variants={itemUp}>
              {p.eyebrow && <p className="pcard__eyebrow">{p.eyebrow}</p>}
              <h3 className="pcard__title">{p.title}</h3>
            </motion.div>

            <motion.p className="pcard__desc" variants={itemUp}>
              {p.description}
            </motion.p>

            <motion.dl className="pcard__meta" variants={itemUp}>
              <div>
                <dt className="mono">Category</dt>
                <dd>{p.category}</dd>
              </div>
              <div>
                <dt className="mono">Stack</dt>
                <dd>{p.stack}</dd>
              </div>
              <div>
                <dt className="mono">Year</dt>
                <dd>{p.year}</dd>
              </div>
            </motion.dl>

            <motion.div className="pcard__thumbs" variants={itemUp}>
              <figure>
                <img src={p.image} alt="" style={{ objectPosition: p.thumbPosition }} />
                <figcaption className="mono">
                  <span>(A)</span>
                  <span>Desktop</span>
                </figcaption>
              </figure>
              <figure>
                {p.mobileImage ? (
                  <img src={p.mobileImage} alt="" className="pcard__mobile" />
                ) : (
                  <div className="pcard__placeholder">Mobile screenshot</div>
                )}
                <figcaption className="mono">
                  <span>(B)</span>
                  <span>Mobile</span>
                </figcaption>
              </figure>
            </motion.div>

            <motion.div className="pcard__foot" variants={itemUp}>
              <p className="pcard__tagline">{p.tagline}</p>
              <Link to={`/work/${p.slug}`} className="mono link-underline">
                View case study ↗
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  )
}