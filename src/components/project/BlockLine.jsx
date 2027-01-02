import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../../utils/ease'

const PIECES = Array.from({ length: 24 }, (_, i) => i)

const piece = {
  hidden: { y: -18, opacity: 0 },
  show: ({ i, delay }) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay + i * 0.035, ease },
  }),
}

// Garis pemisah yang dipasang potong demi potong dari kiri ke kanan.
// Induknya harus punya class "relative" dan garis tepi transparan.
export default function BlockLine({ position = 'top', delay = 0 }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`absolute inset-x-0 z-1 flex h-px ${position === 'top' ? '-top-px' : '-bottom-px'}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true }}
      aria-hidden="true"
    >
      {PIECES.map((i) => (
        <motion.span key={i} className="flex-1 bg-black" variants={piece} custom={{ i, delay }} />
      ))}
    </motion.div>
  )
}
