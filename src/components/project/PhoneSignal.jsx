import { useState } from 'react'
import { motion, useReducedMotion, useSpring } from 'motion/react'

const soft = { stiffness: 150, damping: 18 }

const phone = {
  hidden: { y: '75%', rotate: 10 },
  show: {
    y: '0%',
    rotate: 0,
    transition: { type: 'spring', stiffness: 55, damping: 12, delay: 0.25 },
  },
}

// HP naik dari bawah, lalu memancarkan sinyal seperti menerima data MQTT.
// Saat di-hover HP miring mengikuti kursor dan sinyalnya terpancar lagi.
export default function PhoneSignal({ src, alt }) {
  const reduce = useReducedMotion()
  const [pulse, setPulse] = useState(0) // bertambah = sinyal dipancarkan ulang
  const rotateX = useSpring(0, soft)
  const rotateY = useSpring(0, soft)

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 26)
    rotateX.set((0.5 - (e.clientY - box.top) / box.height) * 18)
  }

  return (
    <motion.div
      className="relative grid aspect-3/4 place-items-center overflow-hidden bg-sand *:[grid-area:1/1]"
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      onViewportEnter={() => setPulse((n) => n || 1)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPulse((n) => n + 1)}
      onPointerMove={follow}
      onPointerLeave={() => {
        rotateX.set(0)
        rotateY.set(0)
      }}
    >
      {!reduce &&
        pulse > 0 &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={`${pulse}-${i}`}
            className="aspect-square w-[90%] rounded-full border-[1.5px] border-red"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1.5, opacity: [0, 0.7, 0] }}
            transition={{
              duration: 2.2,
              delay: (pulse === 1 ? 0.8 : 0) + i * 0.4,
              ease: 'easeOut',
            }}
            aria-hidden="true"
          />
        ))}
      <motion.div className="grid w-full place-items-center" variants={phone}>
        <motion.img
          src={src}
          alt={alt}
          className="h-620 w-auto rounded-[--spacing(24)] max-lg:h-auto max-lg:w-[50%]"
          style={{ rotateX, rotateY, transformPerspective: 900 }}
        />
      </motion.div>
    </motion.div>
  )
}