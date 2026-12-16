import { Children } from 'react'
import { motion } from 'motion/react'
import { ease } from './ease'
import './RevealLines.css'

const tags = { div: motion.div, h1: motion.h1, h2: motion.h2, p: motion.p }

// Setiap anak (baris atau huruf) naik dari balik "masker" secara bergantian.
// inline = true dipakai untuk animasi per huruf.
export default function RevealLines({
  as = 'div',
  className,
  children,
  inline = false,
  stagger = 0.12,
  delay = 0,
  amount = 0.5,
}) {
  const Tag = tags[as]

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const child = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 1, ease } },
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={parent}
    >
      {Children.map(children, (item) => (
        <span className={inline ? 'reveal-mask reveal-mask--inline' : 'reveal-mask'}>
          <motion.span className="reveal-mask__inner" variants={child}>
            {item}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}