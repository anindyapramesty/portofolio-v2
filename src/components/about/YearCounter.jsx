import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { ease } from '../animation/ease'

// Angka tahun berputar dari 2000 sampai tahun yang dituju.
// current = tahun sekarang: merah dan miring
export default function YearCounter({ year, delay = 0, current = false }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const value = useMotionValue(reduce ? year : 2000)
  const text = useTransform(value, (v) => String(Math.round(v)))

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(value, year, { duration: 1.8, delay, ease })
    return () => controls.stop()
  }, [inView, reduce, value, year, delay])

  return (
    <h3
      ref={ref}
      aria-label={String(year)}
      className={`font-serif fs-[93.6] leading-[1.1] font-normal tracking-[-0.02em] max-lg:text-[length:clamp(44px,8vw,64px)] ${current ? 'text-red italic' : ''}`}
    >
      <motion.span aria-hidden="true">{text}</motion.span>
    </h3>
  )
}
