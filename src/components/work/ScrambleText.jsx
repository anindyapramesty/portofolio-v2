import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#/<>'

// Teks kecil diacak dulu, lalu terbaca satu per satu dari kiri.
export default function ScrambleText({ text, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 1 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce) return
    const el = ref.current
    const run = animate(0, text.length, {
      duration: 0.5 + text.length * 0.025,
      delay,
      ease: 'linear',
      onUpdate: (v) => {
        el.textContent = Array.from(text, (char, i) =>
          i < v || !/[a-z0-9]/i.test(char)
            ? char
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join('')
      },
      onComplete: () => {
        el.textContent = text
      },
    })
    return () => {
      run.stop()
      el.textContent = text
    }
  }, [inView, reduce, text, delay])

  return <span ref={ref}>{text}</span>
}