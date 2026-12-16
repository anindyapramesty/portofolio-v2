import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../animation/ease'

// Garis melebar dari titik sentuh huruf "n" dan "t", lalu percikan merah
// berjalan di atasnya sampai ke tulisan "Say hello".
export default function ContactLine() {
  const reduce = useReducedMotion()

  return (
    <div className="contact-hero__line" aria-hidden="true">
      <motion.span
        className="contact-hero__line-ink"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: 0.8, ease }}
      />
      {!reduce && (
        <motion.span
          className="contact-hero__spark"
          initial={{ left: '29.7%', scale: 0 }}
          animate={{ left: ['29.7%', '29.7%', '79.8%', '79.8%'], scale: [0, 1.6, 1, 0] }}
          transition={{ duration: 1.15, delay: 0.8, times: [0, 0.15, 0.85, 1], ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}