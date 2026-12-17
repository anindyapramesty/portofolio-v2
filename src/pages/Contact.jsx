import { Fragment } from 'react'
import { motion } from 'motion/react'
import { ease } from '../components/animation/ease'
import BlindsPhoto from '../components/contact/BlindsPhoto'
import ContactLine from '../components/contact/ContactLine'
import ContactRow from '../components/contact/ContactRow'
import ContactTitle from '../components/contact/ContactTitle'
import Handwriting from '../components/contact/Handwriting'
import ScrambleText from '../components/work/ScrambleText'

const lead =
  'Have a project idea, collaboration opportunity, or just want to say hello? Feel free to reach out. I’d love to hear from you!'

const words = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03, delayChildren: 0.5 } },
}

// Kata naik dari balik masker
const rise = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease } }),
}

const onView = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.4 },
}

export default function Contact() {
  return (
    <div className="overflow-x-clip px-(--pad)">
      {/* ===== JUDUL ===== */}
      <header className="pt-17">
        <div className="flex justify-between mono fs-[10.4]/9">
          <ScrambleText text="03 / Contact" delay={0.2} />
          <ScrambleText text="Klaten, Central Java" delay={0.2} />
        </div>

        <div className="relative pt-36 pb-1">
          <ContactTitle />
          <Handwriting delay={1.75} />
        </div>
        <ContactLine />
      </header>

      <div className="grid grid-cols-[--spacing(443)_--spacing(813)] items-start justify-between pt-70 pb-120 max-lg:grid-cols-1 max-lg:gap-56 max-lg:pt-48 max-lg:pb-80">
        {/* ===== KIRI: TEKS DAN FOTO ===== */}
        <section>
          <motion.h2
            className="font-serif fs-[30.7] leading-38 font-normal tracking-[-0.011em] max-lg:fs-28 max-lg:leading-34"
            variants={words}
            {...onView}
          >
            {lead.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span className="mb-[-0.2em] ml-[-0.12em] inline-block overflow-hidden pb-[0.2em] pl-[0.12em] align-top">
                  <motion.span className="inline-block will-change-transform" variants={rise}>
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </motion.h2>

          <motion.p
            className="mt-22 fs-15/11 leading-[1.6] text-gray"
            variants={fadeUp}
            custom={0.6}
            {...onView}
          >
            Get in touch for web development opportunities, project collaborations, or professional
            inquiries. Feel free to reach out with questions, ideas, or simply to say hello. I’d be
            happy to connect and discuss new opportunities.
          </motion.p>

          <motion.ul className="mt-25 mono fs-10.5/9" variants={fadeUp} custom={0.7} {...onView}>
            <li className="relative pl-18 leading-25 before:absolute before:top-[calc(50%_-_4_*_var(--u))] before:left-0 before:size-8 before:animate-ping-red before:rounded-full before:border-0 before:bg-red before:content-[''] motion-reduce:before:animate-none">
              Currently interning
            </li>
            <li className="relative pl-18 leading-25 before:absolute before:top-[calc(50%_-_4_*_var(--u))] before:left-0 before:size-8 before:rounded-full before:border before:border-black before:content-['']">
              Open to learn
            </li>
          </motion.ul>

          <BlindsPhoto src="/image/foto-contact.webp" alt="Anindya Pramesty" />
        </section>

        {/* ===== KANAN: DAFTAR KONTAK ===== */}
        <ul className="self-center border-t border-black">
          <ContactRow index={0} label="Email" href="mailto:anindyapramesty3@gmail.com">
            anindyapramesty3@gmail.com
          </ContactRow>
          <ContactRow index={1} label="GitHub" href="https://github.com/anindyapramesty">
            anindyapramesty
          </ContactRow>
          <ContactRow index={2} label="Instagram" href="https://www.instagram.com/anindytrys/">
            @anindytrys
          </ContactRow>
          <ContactRow index={3} label="Based in">
            <em>Klaten,</em> Central Java
          </ContactRow>
        </ul>
      </div>
    </div>
  )
}
