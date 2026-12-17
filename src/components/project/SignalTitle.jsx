import { motion, useMotionTemplate, useReducedMotion, useSpring, useTransform } from 'motion/react'

const START = 0.2 // detik saat sinyal mulai berjalan
const SWEEP = 1.3 // lama sinyal melewati judul
const soft = { stiffness: 200, damping: 26 }

// Bentuk sinyal: [x, y] dalam persen, 50 = tengah huruf
const signal =
  'M0 50 L8 50 L11 38 L14 58 L17 50 L25 50 L28 12 L31 90 L34 42 L37 50 L47 50 L50 36 L53 60 L56 50 L64 50 L67 6 L70 94 L73 40 L76 50 L86 50 L89 34 L92 60 L95 50 L100 50'

const letter = {
  hidden: { y: '45%', scaleY: 0.2, opacity: 0 },
  show: (at) => ({
    y: '0%',
    scaleY: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 210,
      damping: 11,
      delay: START + at * SWEEP,
      opacity: { duration: 0.15, delay: START + at * SWEEP },
    },
  }),
}

// Judul: sinyal merah berjalan dari kiri, huruf terlempar naik saat dilewati.
// Saat kursor di atas judul, huruf "memanas" seperti dilihat kamera suhu.
export default function SignalTitle({ lines }) {
  const reduce = useReducedMotion()
  const x = useSpring(0, soft)
  const y = useSpring(0, soft)
  const heat = useSpring(0, { stiffness: 140, damping: 22 })

  const background = useMotionTemplate`radial-gradient(circle at ${x}px ${y}px, #ffc233 0%, #f5701f ${useTransform(heat, (v) => v * 0.35)}px, #ca281d ${useTransform(heat, (v) => v * 0.65)}px, rgb(202 40 29 / 0) ${heat}px)`
  const temperature = useTransform(x, (v) => `${(24 + Math.max(0, v) / 60).toFixed(1)} °C`)

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - box.left
    const py = e.clientY - box.top
    if (e.type === 'pointerenter') {
      x.jump(px)
      y.jump(py)
      heat.set(box.height * 0.75)
    } else {
      x.set(px)
      y.set(py)
    }
  }

  const longest = Math.max(...lines.map((line) => line.length))

  return (
    <motion.h1
      className="relative mt-11 font-serif fs-158 leading-140 font-normal tracking-[-0.035em] max-lg:text-[length:min(19.5vw,150px)] max-lg:leading-[0.9]"
      aria-label={lines.join(' ')}
      initial={reduce ? false : 'hidden'}
      animate="show"
      onPointerEnter={follow}
      onPointerMove={follow}
      onPointerLeave={() => heat.set(0)}
    >
      {lines.map((line) => (
        <span key={line} className="relative block w-fit whitespace-nowrap" aria-hidden="true">
          {Array.from(line, (char, i) => (
            <motion.span
              key={i}
              className="inline-block origin-[50%_85%]"
              variants={letter}
              custom={i / longest}
            >
              {char}
            </motion.span>
          ))}
          {!reduce && (
            <motion.svg
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              initial={{ clipPath: 'inset(-20% 100% -20% 0%)' }}
              animate={{
                clipPath: [
                  'inset(-20% 100% -20% 0%)',
                  'inset(-20% 0% -20% 30%)',
                  'inset(-20% 0% -20% 100%)',
                ],
              }}
              transition={{
                duration: SWEEP * 1.5 * (line.length / longest),
                delay: START,
                times: [0, 0.67, 1],
                ease: 'linear',
              }}
            >
              <path
                d={signal}
                className="fill-none stroke-red stroke-2"
                vectorEffect="non-scaling-stroke"
              />
            </motion.svg>
          )}
        </span>
      ))}

      {/* Salinan judul berwarna panas, hanya terlihat di sekitar kursor */}
      <motion.span
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent"
        style={{ backgroundImage: background }}
        aria-hidden="true"
      >
        {lines.map((line) => (
          <span key={line} className="block">
            {Array.from(line, (char, i) => (
              <span key={i} className="inline-block">
                {char}
              </span>
            ))}
          </span>
        ))}
      </motion.span>
      <motion.span
        className="pointer-events-none absolute top-0 left-0"
        style={{ x, y, opacity: useTransform(heat, [0, 60], [0, 1]) }}
        aria-hidden="true"
      >
        <motion.span className="absolute top-[18px] left-[18px] rounded-full bg-red px-[10px] py-[5px] font-mono fs-12/10 leading-[1.4] tracking-normal whitespace-nowrap text-white">
          {temperature}
        </motion.span>
      </motion.span>
    </motion.h1>
  )
}