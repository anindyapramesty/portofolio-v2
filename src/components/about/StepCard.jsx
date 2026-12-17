import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Kartu langkah terbuka seperti kertas yang dilipat, mengikuti scroll
export default function StepCard({ number, title, desc }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 100%', 'start 62%'],
  })

  const rotateX = useTransform(scrollYProgress, (p) => (reduce ? 0 : -80 * (1 - p) ** 2))
  const opacity = useTransform(scrollYProgress, [0, 0.35], [reduce ? 1 : 0, 1])

  return (
    <li ref={ref}>
      <motion.div
        className="group relative grid min-h-151 grid-cols-[14.6%_26.8%_1fr] items-center bg-paper px-[5%] py-40 shadow-[0_--spacing(26)_--spacing(30)_--spacing(-24)_rgba(0,0,0,0.18)] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-600 after:ease-smooth after:content-[''] hover:after:scale-x-100 max-md:min-h-0 max-md:grid-cols-[88px_1fr] max-md:gap-x-0 max-md:gap-y-16 max-md:px-24 max-md:py-28"
        style={{ rotateX, opacity, transformPerspective: 1400, transformOrigin: '50% 0%' }}
      >
        <span className="font-serif fs-[70.6] leading-none text-red transition-transform duration-600 ease-smooth group-hover:translate-x-[10px] max-lg:fs-56">
          {number}
        </span>
        <h3 className="flex flex-col fs-[40.3] leading-[1.2] font-medium tracking-[-0.01em] uppercase transition-transform duration-600 ease-smooth group-hover:translate-x-[6px] max-lg:fs-24 max-md:fs-28">
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h3>
        <p className="max-w-610 fs-15/11 leading-[1.55] text-gray max-lg:fs-14 max-md:col-span-full">
          {desc}
        </p>
      </motion.div>
    </li>
  )
}
