import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../../utils/ease'

const ROWS = 6
const COLS = 6

// Posisi setiap blok dalam persen. Baris genap digeser setengah blok, seperti susunan paving.
const blocks = []
for (let row = 0; row < ROWS; row++) {
  const shift = row % 2 ? 0.5 : 0
  for (let col = 0; col < COLS + (shift ? 1 : 0); col++) {
    const left = Math.max(0, col - shift)
    const right = Math.min(COLS, col - shift + 1)
    blocks.push({
      left: (left / COLS) * 100,
      width: ((right - left) / COLS) * 100,
      top: (row / ROWS) * 100,
      order: (ROWS - 1 - row) * 0.13 + col * 0.07, // mulai dari kiri bawah
    })
  }
}
const HEIGHT = 100 / ROWS

const lay = {
  hidden: { y: '-70%', scale: 1.15, opacity: 0 },
  show: (delay) => ({
    y: '0%',
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6, delay, ease, opacity: { duration: 0.2, delay } },
  }),
}

// Setelah semua blok terpasang, foto utuh muncul dan garis nat-nya hilang
const whole = {
  hidden: { opacity: 0 },
  show: (delay) => ({ opacity: 1, transition: { duration: 0.6, delay: delay + 1.75 } }),
}

// Foto dipasang blok demi blok seperti memasang paving.
export default function PavingPhoto({ src, alt, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)

  return (
    <motion.div
      className={`relative overflow-hidden bg-sand ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {!reduce &&
        !done &&
        blocks.map((b) => (
          <motion.span
            key={`${b.top}-${b.left}`}
            className="absolute overflow-hidden"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.width}%`,
              height: `${HEIGHT}%`,
            }}
            variants={lay}
            custom={delay + b.order}
            aria-hidden="true"
          >
            {/* Setiap blok memuat foto yang sama, digeser ke potongannya sendiri */}
            <img
              src={src}
              alt=""
              className="absolute max-w-none object-cover"
              style={{
                width: `${10000 / b.width}%`,
                height: `${ROWS * 100}%`,
                left: `${(-b.left / b.width) * 100}%`,
                top: `${(-b.top / HEIGHT) * 100}%`,
              }}
            />
            <span className="absolute inset-0 border border-white/70" />
          </motion.span>
        ))}
      <motion.img
        src={src}
        alt={alt}
        className="absolute inset-0 size-full object-cover"
        variants={whole}
        custom={delay}
        onAnimationComplete={(name) => name === 'show' && setDone(true)}
      />
    </motion.div>
  )
}
