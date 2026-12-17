import { motion } from 'motion/react'
import { ease } from '../animation/ease'

// Garis pemisah yang ditarik dari kiri ke kanan
export default function DrawLine({ delay = 0 }) {
  return (
    <motion.div
      className="h-px origin-left bg-black"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease }}
    />
  )
}
