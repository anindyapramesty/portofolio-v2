import { Children } from 'react'
import { motion } from 'motion/react'
import { ease } from '../../utils/ease'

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
        <span
          className={
            inline
              ? 'mb-[-0.2em] inline-block overflow-hidden pb-[0.2em] align-top'
              : 'mb-[-0.2em] block overflow-hidden pb-[0.2em]'
          }
        >
          <motion.span className="inline-block will-change-transform" variants={child}>
            {item}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
