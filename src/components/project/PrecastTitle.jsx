import { motion, useReducedMotion } from 'motion/react'

const FALL = 0.5 // lama huruf jatuh, dalam detik

// Huruf jatuh seperti balok beton: makin lama makin cepat, lalu memantul sedikit
const block = {
  hidden: { y: '-150%', opacity: 0 },
  show: (delay) => ({
    y: ['-150%', '0%', '-7%', '0%'],
    opacity: 1,
    transition: {
      duration: FALL * 1.6,
      delay,
      times: [0, 0.62, 0.8, 1],
      ease: ['easeIn', 'easeOut', 'easeIn'],
      opacity: { duration: 0.15, delay },
    },
  }),
}

// Debu mengembang di kaki huruf tepat saat huruf mendarat
const dust = {
  hidden: { opacity: 0, scale: 0.3 },
  show: (delay) => ({
    opacity: [0, 0.55, 0],
    scale: [0.3, 1, 1.7],
    transition: { duration: 0.9, delay: delay + FALL, times: [0, 0.2, 1], ease: 'easeOut' },
  }),
}

// Judul disusun dari bawah ke atas seperti menumpuk beton precast.
// Saat kursor di atas huruf, hurufnya amblas seperti paving yang diinjak.
export default function PrecastTitle({ lines }) {
  const reduce = useReducedMotion()

  return (
    <motion.h1
      className="relative mt-11 font-serif fs-118.5 leading-109 font-normal tracking-[-0.035em] max-lg:text-[length:min(12.6vw,104px)] max-lg:leading-[0.9] max-sm:leading-none"
      aria-label={lines.join(' ')}
      initial={reduce ? false : 'hidden'}
      animate="show"
    >
      {lines.map((line, row) => (
        <span key={line} className="block w-fit whitespace-pre" aria-hidden="true">
          {Array.from(line, (char, i) => {
            // baris bawah mendarat lebih dulu, jaraknya dibuat sedikit tidak rata
            const delay = 0.2 + (lines.length - 1 - row) * 0.55 + i * 0.05 + (i % 3) * 0.05
            return (
              <span key={i} className="group/char relative inline-block">
                {!reduce && char !== ' ' && (
                  <motion.span
                    className="pointer-events-none absolute -inset-x-[40%] bottom-0 h-[0.3em] bg-[radial-gradient(closest-side,#8d8983,transparent)]"
                    variants={dust}
                    custom={delay}
                  />
                )}
                <motion.span className="relative inline-block" variants={block} custom={delay}>
                  <span className="inline-block transition-[translate,color] duration-500 ease-smooth group-hover/char:translate-y-[9%] group-hover/char:text-red group-hover/char:duration-100">
                    {char}
                  </span>
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </motion.h1>
  )
}
