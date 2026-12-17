import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { ease } from '../../utils/ease'
import ScrambleText from '../shared/ScrambleText'

const line = {
  hidden: { scaleX: 0 },
  show: (i) => ({ scaleX: 1, transition: { duration: 1.3, delay: i * 0.12, ease } }),
}

const rise = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1, delay: 0.1 + i * 0.12, ease } }),
}

function Arrow({ className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`absolute inset-0 fill-none stroke-current stroke-2 transition-transform duration-500 ease-smooth ${className}`}
    >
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
      <span className="mono fs-10.5/9 text-gray transition-transform duration-550 ease-smooth group-last/item:-translate-y-26 group-hover:translate-x-20 max-lg:col-span-full max-lg:group-last/item:translate-none">
        <ScrambleText text={`(0${index + 1}) ${label}`} delay={index * 0.12} />
      </span>
      <span className="mb-[-0.2em] block overflow-hidden pb-[0.2em] font-serif fs-41 leading-[1.33] tracking-[-0.011em] whitespace-nowrap transition-transform duration-550 ease-smooth group-hover:translate-x-20 max-lg:text-[length:min(5.5vw,41px)]">
        <motion.span className="inline-block will-change-transform" variants={rise} custom={index}>
          {children}
        </motion.span>
      </span>
    </>
  )

  return (
    <motion.li
      className="group/item relative"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {href ? (
        <a
          className="group relative isolate grid h-107 grid-cols-[--spacing(160)_1fr_auto] items-baseline overflow-hidden bg-white pt-25 pr-26 group-last/item:h-105 max-lg:h-auto max-lg:grid-cols-[1fr_auto] max-lg:pt-18 max-lg:pr-4 max-lg:pb-16 max-lg:group-last/item:h-auto"
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          onPointerEnter={enter}
          onPointerLeave={leave}
        >
          {content}
          <span
            className="relative mb-23 size-16 self-center overflow-hidden max-lg:mb-0"
            aria-hidden="true"
          >
            <Arrow className="group-hover:translate-x-[110%] group-hover:-translate-y-[110%]" />
            <Arrow className="-translate-x-[110%] translate-y-[110%] group-hover:translate-none" />
          </span>
          <motion.span
            className="pointer-events-none absolute inset-0 bg-white mix-blend-difference"
            style={{ y: fill }}
            aria-hidden="true"
          />
        </a>
      ) : (
        <div className="relative isolate grid h-107 grid-cols-[--spacing(160)_1fr_auto] items-baseline overflow-hidden bg-white pt-25 pr-26 group-last/item:h-105 max-lg:h-auto max-lg:grid-cols-[1fr_auto] max-lg:pt-18 max-lg:pr-4 max-lg:pb-16 max-lg:group-last/item:h-auto">
          {content}
        </div>
      )}
      <motion.span
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-rule group-last/item:bg-black"
        variants={line}
        custom={index}
        aria-hidden="true"
      />
    </motion.li>
  )
}
