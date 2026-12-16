import { useState } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useSpring } from 'motion/react'
import { ease } from '../animation/ease'

const SLATS = 8 // jumlah bilah tirai
const CENTER = 44.5 // posisi orang di foto hero yang lebar, dalam persen

const slat = {
  hidden: { rotateY: 88, opacity: 0 },
  show: (i) => ({
    rotateY: 0,
    opacity: 1,
    transition: {
      rotateY: { duration: 1.1, delay: i * 0.08, ease },
      opacity: { duration: 0.2, delay: i * 0.08 },
    },
  }),
}

const beam = {
  hidden: { x: '-130%' },
  show: { x: '130%', transition: { duration: 1.6, delay: 0.5, ease: 'easeInOut' } },
}

// Foto terbuka seperti tirai jendela, lalu cahaya lewat di atasnya.
// Saat di-hover foto bergeser mengikuti kursor, karena foto aslinya lebih lebar dari bingkainya.
export default function BlindsPhoto({ src, alt }) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const pan = useSpring(CENTER, { stiffness: 60, damping: 18 })
  const objectPosition = useMotionTemplate`${pan}% 50%`
  const finished = open || reduce

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    pan.set(CENTER + ((e.clientX - box.left) / box.width - 0.5) * 18)
  }

  return (
    <motion.div
      className="contact-photo"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      onPointerMove={follow}
      onPointerLeave={() => pan.set(CENTER)}
    >
      <motion.img src={src} alt={alt} style={{ objectPosition, opacity: finished ? 1 : 0 }} />

      {!finished &&
        Array.from({ length: SLATS }, (_, i) => (
          <motion.span
            key={i}
            className="contact-photo__slat"
            style={{
              left: `${(i * 100) / SLATS}%`,
              width: `${100 / SLATS}%`,
              transformPerspective: 700,
            }}
            variants={slat}
            custom={i}
            onAnimationComplete={() => i === SLATS - 1 && setOpen(true)}
            aria-hidden="true"
          >
            <img
              src={src}
              alt=""
              style={{
                left: `${i * -100}%`,
                width: `${SLATS * 100}%`,
                objectPosition: `${CENTER}% 50%`,
              }}
            />
          </motion.span>
        ))}

      {!reduce && <motion.span className="contact-photo__beam" variants={beam} aria-hidden="true" />}
    </motion.div>
  )
}