import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const LINK = 'a, button, label'
const INPUT = 'input, textarea'

const STAR = 'M0 -11 Q1.8 -1.8 11 0 Q1.8 1.8 0 11 Q-1.8 1.8 -11 0 Q-1.8 -1.8 0 -11Z'
const GHOSTS = 7 // jumlah bintang bayangan

// Satu bintang bayangan. Makin besar order, makin tertinggal, kecil, dan pudar.
function Ghost({ x, y, spin, order, visible }) {
  const lag = 0.03 + order * 0.035 // detik di belakang kursor
  const follow = { stiffness: (2 / lag) ** 2, damping: 4 / lag }
  const ghostX = useSpring(x, follow)
  const ghostY = useSpring(y, follow)
  const rotate = useTransform(spin, (v) => v - order * 14)

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-99"
      style={{ x: ghostX, y: ghostY }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="-12 -12 24 24"
        className="absolute -top-[14px] -left-[14px] size-[28px] overflow-visible fill-red"
        style={{ rotate }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: visible ? 1 - order * 0.08 : 0,
          opacity: visible ? 0.8 - order * 0.08 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        <path d={STAR} />
      </motion.svg>
    </motion.div>
  )
}

// Kursor berbentuk bintang merah, diikuti bintang-bintang bayangan.
// Di atas link menjadi garis tepi yang lebih besar, dan mengecil saat diklik.
// Elemen dengan data-cursor="hide" menyembunyikannya.
export default function CursorFollower() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false) // true = pengunjung memakai mouse
  const [mode, setMode] = useState('hide') // hide | star | link
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const turn = useMotionValue(0)
  const spin = useSpring(turn, { stiffness: 90, damping: 16 })

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== 'mouse') return

      const distance = Math.hypot(e.clientX - x.get(), e.clientY - y.get())
      x.set(e.clientX)
      y.set(e.clientY)
      turn.set(turn.get() + Math.min(distance, 100) * 0.8)
      setActive(true)

      if (e.target.closest(`[data-cursor="hide"], ${INPUT}`)) setMode('hide')
      else setMode(e.target.closest(LINK) ? 'link' : 'star')
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setMode('hide')

    const page = document.documentElement
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', move) // saat halaman di-scroll
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    page.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      page.removeEventListener('pointerleave', leave)
    }
  }, [x, y, turn])

  if (!active) return null

  const size = { hide: 0, star: 1, link: 1.8 }[mode]

  return (
    <>
      {/* Panah bawaan disembunyikan, kecuali di kolom isian */}
      <style>{`*:not(${INPUT}) { cursor: none !important; }`}</style>

      {!reduce &&
        Array.from({ length: GHOSTS }, (_, i) => (
          <Ghost key={i} x={x} y={y} spin={spin} order={i + 1} visible={mode === 'star'} />
        ))}

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-100"
        style={{ x, y }}
        aria-hidden="true"
      >
        <motion.svg
          viewBox="-12 -12 24 24"
          className={`absolute -top-[14px] -left-[14px] size-[28px] overflow-visible transition-[fill,stroke] duration-200 ${
            mode === 'link' ? 'fill-transparent stroke-red' : 'fill-red stroke-white'
          }`}
          style={{ rotate: reduce ? 0 : spin }}
          initial={{ scale: 0 }}
          animate={{ scale: pressed ? size * 0.7 : size }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        >
          <path
            d={STAR}
            strokeWidth="1.2"
            strokeLinejoin="round"
            paintOrder="stroke"
          />
        </motion.svg>
      </motion.div>
    </>
  )
}