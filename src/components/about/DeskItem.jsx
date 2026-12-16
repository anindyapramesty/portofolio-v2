import { motion, useReducedMotion, useTransform } from 'motion/react'

// Barang di meja (polaroid, sticky note, kartu) keluar satu per satu dari
// balik kertas catatan, lalu berhenti tepat di posisi desain.
// Mengikuti scroll, jadi kalau di-scroll balik barangnya masuk lagi.
//
// progress : 0 - 1 dari scroll
// from     : { x, y, r } jarak awal (ukuran desain 1440px) dan putaran awal
// range    : kapan barang ini mulai dan selesai bergerak
export default function DeskItem({ progress, from, range, className, children }) {
  const reduce = useReducedMotion()

  const transform = useTransform(progress, (p) => {
    const t = Math.min(Math.max((p - range[0]) / (range[1] - range[0]), 0), 1)
    const left = reduce ? 0 : (1 - t) ** 3 // sisa jarak: 1 = di awal, 0 = sampai
    if (left === 0) return 'none'
    return `translate(calc(${from.x * left} * var(--u)), calc(${from.y * left} * var(--u))) rotate(${from.r * left}deg)`
  })

  return (
    <motion.div className={className} style={{ transform }}>
      {children}
    </motion.div>
  )
}