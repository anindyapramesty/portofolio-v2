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
      className="relative mt-29 h-332 overflow-hidden max-lg:aspect-443/332 max-lg:h-auto"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      onPointerMove={follow}
      onPointerLeave={() => pan.set(CENTER)}
    >
      <motion.img
        src={src}
        alt={alt}
        className="absolute top-[-2.4%] h-[105%] w-full bg-transparent object-cover"
        style={{ objectPosition, opacity: finished ? 1 : 0 }}
      />

      {!finished &&
        Array.from({ length: SLATS }, (_, i) => (
          <motion.span
            key={i}
            className="absolute top-0 h-full overflow-hidden"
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
              className="absolute top-[-2.4%] h-[105%] w-full max-w-none bg-transparent object-cover"
              style={{
                left: `${i * -100}%`,
                width: `${SLATS * 100}%`,
                objectPosition: `${CENTER}% 50%`,
              }}
            />
          </motion.span>
        ))}

      {!reduce && (
        <motion.span
          className="pointer-events-none absolute inset-[-10%] bg-[linear-gradient(105deg,transparent_30%,rgb(255_244_220_/_0.55)_46%,transparent_52%,rgb(255_244_220_/_0.4)_60%,transparent_72%)] mix-blend-soft-light"
          variants={beam}
          aria-hidden="true"
        />
      )}
    </motion.div>
  )
}
