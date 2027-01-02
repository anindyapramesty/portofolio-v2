import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react'

const soft = { stiffness: 120, damping: 20 }

// Huruf mulai sebagai bayangan besar dan buram, lalu mendekat ke layar dan menajam
const letter = {
  hidden: { opacity: 0, scale: 1.9, y: '18%', rotate: 0, filter: 'blur(16px)' },
  show: ({ delay, tilt }) => ({
    opacity: 1,
    scale: 1,
    y: '0%',
    rotate: [tilt, -tilt * 0.4, 0],
    filter: 'blur(0px)',
    transition: { duration: 1.7, ease: [0.35, 0, 0.2, 1], delay, opacity: { duration: 0.8, delay } },
  }),
}

// Cahaya lampu yang menyala di belakang judul saat halaman dibuka
const lamp = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: [0, 1, 0],
    scale: [0.6, 1, 1.15],
    transition: { duration: 3.4, times: [0, 0.35, 1], ease: 'easeInOut' },
  },
}

// Judul seperti pertunjukan wayang kulit: bayangan di layar yang disinari lampu.
// Saat kursor di atas judul, kursor menjadi lampunya dan bayangan huruf menjauhi cahaya.
export default function ShadowTitle({ lines }) {
  const reduce = useReducedMotion()
  const x = useSpring(0, soft) // posisi lampu
  const y = useSpring(0, soft)
  const shadowX = useSpring(0, soft) // geseran bayangan
  const shadowY = useSpring(0, soft)
  const light = useSpring(0, { stiffness: 90, damping: 20 }) // 1 = lampu menyala
  const shadowOpacity = useTransform(light, [0, 1], [0, 0.3])

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - box.left
    const py = e.clientY - box.top
    if (e.type === 'pointerenter') {
      x.jump(px)
      y.jump(py)
      light.set(1)
    } else {
      x.set(px)
      y.set(py)
    }
    shadowX.set((0.5 - px / box.width) * 70)
    shadowY.set((0.5 - py / box.height) * 50)
  }

  return (
    <motion.h1
      className="relative isolate mt-11 font-serif fs-118.5 leading-109 font-normal tracking-[-0.035em] max-lg:text-[length:min(12.6vw,104px)] max-lg:leading-[0.9] max-sm:leading-none"
      aria-label={lines.join(' ')}
      initial={reduce ? false : 'hidden'}
      animate="show"
      onPointerEnter={follow}
      onPointerMove={follow}
      onPointerLeave={() => {
        light.set(0)
        shadowX.set(0)
        shadowY.set(0)
      }}
    >
      {/* Lampu pembuka */}
      {!reduce && (
        <motion.span
          className="pointer-events-none absolute inset-x-0 -inset-y-[30%] -z-1 bg-[radial-gradient(closest-side,rgb(255_178_64/0.45),rgb(255_178_64/0))]"
          variants={lamp}
          aria-hidden="true"
        />
      )}

      {/* Lampu dan bayangan yang mengikuti kursor */}
      <motion.span
        className="pointer-events-none absolute top-0 left-0 -z-1"
        style={{ x, y, opacity: light }}
        aria-hidden="true"
      >
        <span className="absolute size-560 -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_178_64/0.55),rgb(255_178_64/0.18)_45%,rgb(255_178_64/0))]" />
      </motion.span>
      <motion.span
        className="pointer-events-none absolute inset-0 -z-1 blur-[5px]"
        style={{ x: shadowX, y: shadowY, opacity: shadowOpacity, scale: 1.03 }}
        aria-hidden="true"
      >
        {lines.map((line) => (
          <span key={line} className="block whitespace-pre">
            {Array.from(line, (char, i) => (
              <span key={i} className="inline-block">
                {char}
              </span>
            ))}
          </span>
        ))}
      </motion.span>

      {lines.map((line, row) => (
        <span key={line} className="block w-fit whitespace-pre" aria-hidden="true">
          {Array.from(line, (char, i) => (
            <motion.span
              key={i}
              className="inline-block origin-bottom"
              variants={letter}
              custom={{
                // huruf di tengah baris muncul lebih dulu
                delay: 0.25 + row * 0.15 + Math.abs(i - (line.length - 1) / 2) * 0.06,
                tilt: i % 2 ? 7 : -7,
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  )
}