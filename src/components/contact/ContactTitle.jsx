import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ease } from '../animation/ease'

const IMPACT = 0.8 // detik saat kedua bagian kata bersentuhan
const LIFT = 0.13 // tinggi lompatan huruf, dalam em

// Satu huruf. Melompat dan memerah saat terkena getaran atau didekati kursor.
function Letter({ char, distance, pointer, reduce }) {
  const ref = useRef(null)
  const lift = useMotionValue(0)
  const y = useTransform(lift, (v) => `${-v}em`)
  const color = useTransform(lift, [0, LIFT], ['#111111', '#ca281d'])

  // Getaran menjalar dari titik sentuh ke huruf paling ujung
  useEffect(() => {
    if (reduce) return
    const run = animate(lift, [0, LIFT, 0], {
      duration: 0.7,
      delay: IMPACT + distance * 0.07,
      ease: 'easeInOut',
    })
    return () => run.stop()
  }, [lift, distance, reduce])

  // Huruf di dekat kursor terangkat
  useEffect(() => {
    if (reduce) return
    return pointer.on('change', (x) => {
      const box = ref.current.getBoundingClientRect()
      const gap = x === null ? Infinity : (x - box.left - box.width / 2) / (box.height * 0.45)
      animate(lift, LIFT * Math.exp(-gap * gap), { type: 'spring', stiffness: 260, damping: 16 })
    })
  }, [lift, pointer, reduce])

  return (
    <motion.span ref={ref} className="inline-block" style={{ y, color }}>
      {char}
    </motion.span>
  )
}

// "Con" dan "tact" meluncur dari dua sisi, bersentuhan, lalu hurufnya bergetar.
export default function ContactTitle() {
  const reduce = useReducedMotion()
  const pointer = useMotionValue(null)

  const slide = (side) => ({
    initial: reduce ? false : { x: `${side * 70}vw` },
    animate: { x: reduce ? '0vw' : [`${side * 70}vw`, '0vw', `${side * 1.1}vw`, '0vw'] },
    transition: {
      duration: 1.3,
      delay: 0.15,
      times: [0, 0.5, 0.68, 1],
      ease: ['easeIn', 'easeOut', ease],
    },
  })

  return (
    <h1
      className="w-[fit-content] cursor-default font-serif fs-245 leading-none font-normal tracking-[-0.04em] whitespace-nowrap max-lg:text-[length:min(27.5vw,240px)]"
      aria-label="Contact"
      onPointerMove={(e) => e.pointerType === 'mouse' && pointer.set(e.clientX)}
      onPointerLeave={() => pointer.set(null)}
    >
      <motion.span className="inline-block" aria-hidden="true" {...slide(-1)}>
        {['C', 'o', 'n'].map((char, i) => (
          <Letter key={i} char={char} distance={2 - i} pointer={pointer} reduce={reduce} />
        ))}
      </motion.span>
      <motion.span className="inline-block" aria-hidden="true" {...slide(1)}>
        {['t', 'a', 'c', 't'].map((char, i) => (
          <Letter key={i} char={char} distance={i} pointer={pointer} reduce={reduce} />
        ))}
      </motion.span>
    </h1>
  )
}
