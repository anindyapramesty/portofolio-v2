import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'

function Word({ read, from, to, children }) {
  const opacity = useTransform(read, [from, to], [0.12, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

// Kata demi kata menjadi jelas mengikuti scroll, dan tetap jelas setelah terbaca.
// Teks di antara tanda *bintang* tampil miring, gayanya diatur lewat italicClass.
export default function ReadText({ text, className, italicClass }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const read = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => read.set(Math.max(read.get(), v)))

  const total = text.split(' ').length
  let count = 0

  const words = (part) =>
    part.split(/( )/).map((word, i) => {
      if (word === ' ' || word === '') return word
      const from = (count++ / total) * 0.85
      return (
        <Word key={i} read={read} from={from} to={from + 0.15}>
          {word}
        </Word>
      )
    })

  const show = reduce ? (part) => part : words

  return (
    <p ref={ref} className={className}>
      {text.split('*').map((part, i) =>
        i % 2 ? (
          <em key={i} className={italicClass}>
            {show(part)}
          </em>
        ) : (
          show(part)
        ),
      )}
    </p>
  )
}