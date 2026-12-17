import { motion, useReducedMotion } from 'motion/react'

// Garis merah turun dari atas ke bawah
const line = {
  hidden: { top: '0%', opacity: 0 },
  show: (delay) => ({
    top: '100%',
    opacity: [0, 1, 1, 0],
    transition: {
      duration: 1.8,
      delay,
      ease: 'easeInOut',
      opacity: { duration: 1.8, delay, times: [0, 0.08, 0.92, 1] },
    },
  }),
}

// Foto berwarna terbuka dengan kecepatan yang sama seperti garisnya
const reveal = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
  show: (delay) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.8, delay, ease: 'easeInOut' },
  }),
}

// Foto yang dipindai: awalnya pudar, lalu berwarna setelah dilewati garis merah.
export default function ScanPhoto({ src, alt, className = '', delay = 0 }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Foto pudar di belakang */}
      <img src={src} alt="" className="size-full object-cover opacity-20 grayscale" />

      {/* Foto berwarna di depan */}
      <motion.img
        src={src}
        alt={alt}
        className="absolute inset-0 size-full object-cover"
        variants={reveal}
        custom={delay}
      />

      {/* Garis pemindai dan cahayanya */}
      {!reduce && (
        <motion.span
          className="absolute inset-x-0 h-[2px] bg-red before:absolute before:inset-x-0 before:bottom-full before:h-80 before:bg-linear-to-t before:from-red/35 before:to-transparent"
          variants={line}
          custom={delay}
          aria-hidden="true"
        />
      )}
    </motion.div>
  )
}