import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Kartu langkah terbuka seperti kertas yang dilipat, mengikuti scroll
export default function StepCard({ number, title, desc }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 100%', 'start 62%'],
  })

  const rotateX = useTransform(scrollYProgress, (p) => (reduce ? 0 : -80 * (1 - p) ** 2))
  const opacity = useTransform(scrollYProgress, [0, 0.35], [reduce ? 1 : 0, 1])

  return (
    <li ref={ref}>
      <motion.div
        className="about-step"
        style={{ rotateX, opacity, transformPerspective: 1400, transformOrigin: '50% 0%' }}
      >
        <span className="about-step__num">{number}</span>
        <h3 className="about-step__title">
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h3>
        <p className="about-step__desc">{desc}</p>
      </motion.div>
    </li>
  )
}