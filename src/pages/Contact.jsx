import { Fragment } from 'react'
import { motion } from 'motion/react'
import { ease } from '../components/animation/ease'
import '../components/animation/RevealLines.css'
import BlindsPhoto from '../components/contact/BlindsPhoto'
import ContactLine from '../components/contact/ContactLine'
import ContactRow from '../components/contact/ContactRow'
import ContactTitle from '../components/contact/ContactTitle'
import Handwriting from '../components/contact/Handwriting'
import ScrambleText from '../components/work/ScrambleText'
import './Contact.css'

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
    <div className="contact-page">
      {/* ===== JUDUL ===== */}
      <header className="contact-hero">
        <div className="contact-hero__labels mono">
          <ScrambleText text="03 / Contact" delay={0.2} />
          <ScrambleText text="Klaten, Central Java" delay={0.2} />
        </div>

        <div className="contact-hero__row">
          <ContactTitle />
          <Handwriting delay={1.75} />
        </div>
        <ContactLine />
      </header>

      <div className="contact-main">
        {/* ===== KIRI: TEKS DAN FOTO ===== */}
        <section className="contact-intro">
          <motion.h2 className="contact-intro__lead" variants={words} {...onView}>
            {lead.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span className="reveal-mask reveal-mask--inline">
                  <motion.span className="reveal-mask__inner" variants={rise}>
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </motion.h2>

          <motion.p className="contact-intro__text" variants={fadeUp} custom={0.6} {...onView}>
            Get in touch for web development opportunities, project collaborations, or
            professional inquiries. Feel free to reach out with questions, ideas, or simply to
            say hello. I’d be happy to connect and discuss new opportunities.
          </motion.p>

          <motion.ul className="contact-status mono" variants={fadeUp} custom={0.7} {...onView}>
            <li className="contact-status__now">Currently interning</li>
            <li>Open to learn</li>
          </motion.ul>

          <BlindsPhoto src="/image/foto-contact.webp" alt="Anindya Pramesty" />
        </section>

        {/* ===== KANAN: DAFTAR KONTAK ===== */}
        <ul className="contact-rows">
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