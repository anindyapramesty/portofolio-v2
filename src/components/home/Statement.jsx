import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import RevealLines from '../animation/RevealLines'
import { ease } from '../animation/ease'
import './Statement.css'

// Kurung "terbuka": mulai rapat di tengah, lalu bergeser ke posisi aslinya
const parenOpen = (fromX) => ({
  hidden: { x: fromX, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 1.3, ease } },
})

// Foto terbuka dari tengah ke samping, mengikuti kurung
const photoOpen = {
  hidden: { clipPath: 'inset(0% 50% 0% 50%)' },
  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease } },
}

const captionIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.8, ease } },
}

export default function Statement({ image }) {
  const mediaRef = useRef(null)

  // Foto sedikit zoom-out di dalam bingkainya saat di-scroll melewatinya
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  })
  const imageZoom = useTransform(scrollYProgress, [0, 0.5], [1.15, 1])

  return (
    <section id="statement" className="statement container">
      <RevealLines as="h2" className="statement__big">
        <span>Building</span>
        <span>Clean websites</span>
      </RevealLines>
      <RevealLines as="p" className="statement__sub" delay={0.3}>
        <span>HTML, CSS, JavaScript &amp; React</span>
      </RevealLines>

      <motion.div
        ref={mediaRef}
        className="statement__media"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span className="statement__paren" variants={parenOpen(120)}>
          (
        </motion.span>
        <figure>
          <motion.div className="statement__photo" variants={photoOpen}>
            <motion.img src={image} alt="Anindya Pramesty" style={{ scale: imageZoom }} />
          </motion.div>
          <motion.figcaption variants={captionIn}>
            Clean, readable, and well-organized code that makes future updates
            and website maintenance easier.
          </motion.figcaption>
        </figure>
        <motion.span className="statement__paren" variants={parenOpen(-120)}>
          )
        </motion.span>
      </motion.div>

      <RevealLines as="h2" className="statement__big">
        <span>That are easy to use.</span>
      </RevealLines>
    </section>
  )
}