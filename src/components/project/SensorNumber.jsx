import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { ease } from '../../utils/ease'

// Angka turun cepat seperti pembacaan sensor, lalu berhenti di nilai akhirnya
export default function SensorNumber({ value, delay = 0 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 1 })
  const count = useMotionValue(reduce ? value : 60 + value * 9)
  const text = useTransform(count, (v) => String(Math.round(v)).padStart(2, '0'))

  useEffect(() => {
    if (!inView || reduce) return
    const run = animate(count, value, { duration: 1.7, delay, ease })
    return () => run.stop()
  }, [inView, reduce, count, value, delay])

  return (
    <span
      ref={ref}
      className="block font-serif fs-48 leading-[1.2] transition-colors duration-300 group-hover:text-red"
    >
      <motion.span>{text}</motion.span>
    </span>
  )
}