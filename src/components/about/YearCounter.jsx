import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ease } from '../animation/ease'

// Angka tahun berputar dari 2000 sampai tahun yang dituju
export default function YearCounter({ year, delay = 0 }) {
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
    <h3 ref={ref} aria-label={String(year)}>
      <motion.span aria-hidden="true">{text}</motion.span>
    </h3>
  )
}