import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { ease } from '../animation/ease'
import ScrambleText from '../work/ScrambleText'

const line = {
  hidden: { scaleX: 0 },
  show: (i) => ({ scaleX: 1, transition: { duration: 1.3, delay: i * 0.12, ease } }),
}

const rise = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1, delay: 0.1 + i * 0.12, ease } }),
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="M1.5 14.5 14 2M3.5 1.5H14.5V12.5" />
    </svg>
  )
}

// Satu baris kontak. Saat di-hover warnanya terbalik mengikuti arah kursor:
// masuk dari atas = isian turun dari atas, keluar ke bawah = isian keluar ke bawah.
export default function ContactRow({ index, label, href, children }) {
  const fill = useMotionValue('-101%')
  const reduce = useReducedMotion()
  const external = href?.startsWith('http')
  const options = { duration: reduce ? 0 : 0.55, ease }

  const side = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    return e.clientY < box.top + box.height / 2 ? '-101%' : '101%'
  }

  const enter = (e) => {
    if (e.pointerType !== 'mouse') return
    fill.jump(side(e))
    animate(fill, '0%', options)
  }

  const leave = (e) => {
    if (e.pointerType !== 'mouse') return
    animate(fill, side(e), options)
  }

  const content = (
    <>
      <span className="contact-row__label mono">
        <ScrambleText text={`(0${index + 1}) ${label}`} delay={index * 0.12} />
      </span>
      <span className="contact-row__value reveal-mask">
        <motion.span className="reveal-mask__inner" variants={rise} custom={index}>
          {children}
        </motion.span>
      </span>
    </>
  )

  return (
    <motion.li
      className="contact-row"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {href ? (
        <a
          className="contact-row__inner"
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          onPointerEnter={enter}
          onPointerLeave={leave}
        >
          {content}
          <span className="contact-row__arrow" aria-hidden="true">
            <Arrow />
            <Arrow />
          </span>
          <motion.span className="contact-row__fill" style={{ y: fill }} aria-hidden="true" />
        </a>
      ) : (
        <div className="contact-row__inner">{content}</div>
      )}
      <motion.span className="contact-row__line" variants={line} custom={index} aria-hidden="true" />
    </motion.li>
  )
}