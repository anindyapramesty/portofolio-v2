import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import RevealLines from '../animation/RevealLines'
import { ease } from '../animation/ease'

// Kurung "terbuka": mulai rapat di tengah, lalu bergeser ke posisi aslinya
const parenOpen = (fromX) => ({
  hidden: { x: fromX, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 1.3, ease } },
})

// Foto terbuka dari tengah ke samping, mengikuti kurung
const photoOpen = {
  hidden: { clipPath: 'inset(0% 50% 0% 50%)' },
  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease } },
}

const captionIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.8, ease } },
}

export default function Statement({ image }) {
  const mediaRef = useRef(null)

  // Foto sedikit zoom-out di dalam bingkainya saat di-scroll melewatinya
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  })
  const imageZoom = useTransform(scrollYProgress, [0, 0.5], [1.15, 1])

  return (
    <section id="statement" className="px-(--pad) pt-157 pb-150 text-center max-lg:py-96">
      <RevealLines
        as="h2"
        className="font-sans fs-84 leading-[1.05] font-semibold tracking-[-0.02em] uppercase max-lg:text-[length:clamp(34px,9vw,76px)]"
      >
        <span>Building</span>
        <span>Clean websites</span>
      </RevealLines>
      <RevealLines
        as="p"
        className="mt-40 font-serif fs-[29.4] leading-[1.3] text-gray max-lg:mt-20 max-lg:text-[length:clamp(17px,3.4vw,26px)]"
        delay={0.3}
      >
        <span>HTML, CSS, JavaScript &amp; React</span>
      </RevealLines>

      <motion.div
        ref={mediaRef}
        className="mt-22 mb-58 flex items-start justify-center gap-10 max-lg:mt-16 max-lg:mb-36 max-lg:gap-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span
          className="-mt-27 font-sans fs-262 leading-none font-extralight max-lg:text-[length:clamp(130px,38vw,240px)]"
          variants={parenOpen(120)}
        >
          (
        </motion.span>
        <figure className="w-340 max-lg:w-[54vw] max-lg:max-w-340">
          <motion.div className="overflow-hidden" variants={photoOpen}>
            <motion.img
              src={image}
              alt="Anindya Pramesty"
              className="aspect-340/230 w-full object-cover"
              style={{ scale: imageZoom }}
            />
          </motion.div>
          <motion.figcaption
            className="mt-7 fs-13/10 leading-[1.55] text-gray max-lg:fs-11"
            variants={captionIn}
          >
            Clean, readable, and well-organized code that makes future updates and website
            maintenance easier.
          </motion.figcaption>
        </figure>
        <motion.span
          className="-mt-27 font-sans fs-262 leading-none font-extralight max-lg:text-[length:clamp(130px,38vw,240px)]"
          variants={parenOpen(-120)}
        >
          )
        </motion.span>
      </motion.div>

      <RevealLines
        as="h2"
        className="font-sans fs-84 leading-[1.05] font-semibold tracking-[-0.02em] uppercase max-lg:text-[length:clamp(34px,9vw,76px)]"
      >
        <span>That are easy to use.</span>
      </RevealLines>
    </section>
  )
}
