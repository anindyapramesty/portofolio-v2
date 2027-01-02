import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../../utils/ease'

const SLICES = 6
const indexes = Array.from({ length: SLICES }, (_, i) => i)
const side = (i) => (i % 2 ? 1 : -1) // potongan genap dari kiri, ganjil dari kanan

// Garis potong merah melintas lebih dulu, seperti garis bantu saat slicing
const guide = {
  hidden: { scaleX: 0, opacity: 1 },
  show: (i) => ({
    scaleX: 1,
    opacity: [1, 1, 0],
    transition: {
      duration: 0.7,
      delay: 0.1 + i * 0.08,
      ease,
      opacity: { duration: 1.9, delay: 0.1 + i * 0.08, times: [0, 0.75, 1] },
    },
  }),
}

const slice = {
  hidden: (i) => ({ x: `${side(i) * 190}%` }),
  show: (i) => ({ x: '0%', transition: { duration: 1.1, delay: 0.5 + i * 0.09, ease } }),
  apart: (i) => ({
    x: `${side(i) * 7}%`,
    transition: { type: 'spring', stiffness: 260, damping: 18 },
  }),
}

// Tampilan HP datang sebagai potongan-potongan, lalu menyatu menjadi satu halaman.
// Saat disentuh kursor, potongannya bergeser lagi.
export default function SlicedPhone({ src, alt }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="relative grid aspect-3/4 place-items-center overflow-hidden bg-[#dedbd4]"
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      whileHover={reduce ? undefined : 'apart'}
      viewport={{ once: true, amount: 0.35 }}
    >
      <div className="relative aspect-780/1688 h-620 max-lg:h-auto max-lg:w-[50%]" role="img" aria-label={alt}>
        {indexes.map((i) => (
          <motion.span
            key={i}
            className="absolute inset-x-0 overflow-hidden first:rounded-t-[--spacing(24)] last:rounded-b-[--spacing(24)]"
            style={{
              top: `${(i / SLICES) * 100}%`,
              // sedikit lebih tinggi supaya sambungannya tidak terlihat
              height: `${100 / SLICES + (i < SLICES - 1 ? 0.2 : 0)}%`,
            }}
            variants={slice}
            custom={i}
          >
            <img
              src={src}
              alt=""
              className="absolute inset-x-0 aspect-780/1688 w-full max-w-none"
              style={{ top: `${(-i * 100) / (i < SLICES - 1 ? 1 + 0.002 * SLICES : 1)}%` }}
            />
          </motion.span>
        ))}
      </div>

      {!reduce && (
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 h-620 -translate-y-1/2 max-lg:aspect-780/1688 max-lg:h-auto max-lg:w-[50%] max-lg:inset-x-auto"
          aria-hidden="true"
        >
          {indexes.slice(1).map((i) => (
            <motion.span
              key={i}
              className="absolute -inset-x-[50%] h-px origin-left bg-red"
              style={{ top: `${(i / SLICES) * 100}%` }}
              variants={guide}
              custom={i}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
