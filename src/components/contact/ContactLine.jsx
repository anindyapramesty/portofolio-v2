import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../animation/ease'

// Garis melebar dari titik sentuh huruf "n" dan "t", lalu percikan merah
// berjalan di atasnya sampai ke tulisan "Say hello".
export default function ContactLine() {
  const reduce = useReducedMotion()

  return (
    <div className="relative h-px" aria-hidden="true">
      <motion.span
        className="absolute inset-0 origin-[29.7%_50%] bg-black"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: 0.8, ease }}
      />
      {!reduce && (
        <motion.span
          className="absolute -top-4 -ml-4.5 size-9 rounded-full bg-red shadow-[0_0_--spacing(18)_--spacing(3)_rgb(202_40_29_/_0.45)]"
          initial={{ left: '29.7%', scale: 0 }}
          animate={{ left: ['29.7%', '29.7%', '79.8%', '79.8%'], scale: [0, 1.6, 1, 0] }}
          transition={{ duration: 1.15, delay: 0.8, times: [0, 0.15, 0.85, 1], ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}
