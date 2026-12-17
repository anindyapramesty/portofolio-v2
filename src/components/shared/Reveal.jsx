import { motion } from 'motion/react'
import { ease } from '../../utils/ease'

// Elemen muncul dari bawah sambil fade-in saat masuk layar
export default function Reveal({ children, className, delay = 0, y = 40 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}