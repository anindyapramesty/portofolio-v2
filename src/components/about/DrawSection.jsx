import { motion } from 'motion/react'
import { ease } from '../animation/ease'

const line = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.4, ease } },
}

// Section dengan garis atas yang tergambar dari kiri ke kanan
export default function DrawSection({ className, children }) {
  return (
    <motion.section
      className={`about-section draw-section ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.span className="draw-section__line" variants={line} aria-hidden="true" />
      {children}
    </motion.section>
  )
}