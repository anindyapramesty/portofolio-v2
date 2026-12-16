import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import './CoverSheet.css'

// Lembaran putih berisi semua section setelah hero.
// Lembaran ini naik menutupi hero yang sedang menempel (efek tirai).
// Selama naik: sudut atas membulat + ada bayangan.
// Setelah menutupi penuh: sudut kembali lurus, persis seperti desain.
export default function CoverSheet({ children }) {
  const ref = useRef(null)

  // 0 = tepi atas lembaran di bawah layar, 1 = tepi atas lembaran di atas layar
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  })

  const radius = useTransform(scrollYProgress, [0, 1], [40, 0])
  const shadowAlpha = useTransform(scrollYProgress, [0, 0.9, 1], [0.25, 0.25, 0])
  const boxShadow = useTransform(shadowAlpha, (a) => `0 -30px 60px rgba(0, 0, 0, ${a})`)

  return (
    <motion.div
      ref={ref}
      className="cover-sheet"
      style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius, boxShadow }}
    >
      {children}
    </motion.div>
  )
}