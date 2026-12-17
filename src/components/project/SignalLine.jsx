import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'

const POINTS = 220
const wave = (x) => Math.sin(x * 95) * 0.6 + Math.sin(x * 211 + 1) * 0.4

// Garis pemisah yang digambar seperti grafik sensor: ujungnya bergetar,
// lalu tenang menjadi garis lurus. Saat disentuh kursor, garisnya bergetar lagi.
// Induknya harus punya class "relative" dan garis tepi transparan.
export default function SignalLine({ position = 'top', delay = 0 }) {
  const ref = useRef(null)
  const touch = useRef(0.5)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [flat, setFlat] = useState(false)

  const head = useMotionValue(0) // ujung garis, 1 = kanan layar
  const shake = useMotionValue(0) // kekuatan getaran dari kursor

  const path = useTransform([head, shake], ([h, s]) => {
    let d = ''
    for (let i = 0; i <= POINTS; i++) {
      const x = i / POINTS
      if (x > h) break
      const fromHead = Math.exp((x - h) / 0.12) * wave(x) * 46
      const gap = (x - touch.current) / 0.07
      const fromTouch = s * Math.exp(-gap * gap) * Math.cos(gap * 5) * 30
      d += `${i ? 'L' : 'M'}${(x * 100).toFixed(2)} ${(50 + fromHead + fromTouch).toFixed(2)}`
    }
    return d || 'M0 50'
  })

  useEffect(() => {
    if (!inView || reduce) return
    const run = animate(head, 1.8, {
      duration: 2.2,
      delay,
      ease: [0.3, 0.1, 0.3, 1],
      onComplete: () => setFlat(true),
    })
    return () => run.stop()
  }, [inView, reduce, delay, head])

  const pluck = (e) => {
    if (!flat || reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    touch.current = (e.clientX - box.left) / box.width
    setFlat(false)
    shake.set(1)
    animate(shake, 0, {
      type: 'spring',
      stiffness: 500,
      damping: 7,
      onComplete: () => setFlat(true),
    })
  }

  const straight = flat || reduce // garis biasa, grafiknya disembunyikan

  return (
    <div
      ref={ref}
      className={`absolute inset-x-0 z-1 h-px after:absolute after:inset-x-0 after:-inset-y-[7px] ${
        position === 'top' ? '-top-px' : '-bottom-px'
      } ${straight ? 'bg-black' : ''}`}
      onPointerEnter={pluck}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute -top-22 left-0 h-[calc(44*var(--u)+1px)] w-full overflow-visible ${
          straight ? 'invisible' : ''
        }`}
      >
        <motion.path
          d={path}
          className="fill-none stroke-black"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}