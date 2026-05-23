import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const pillars = [
  {
    icon: '⬡',
    title: 'Exclusive Access',
    desc: 'Only creditworthy Indians get in. Your credit score is your passport to the club.',
  },
  {
    icon: '◈',
    title: 'Zero-Cost Benefits',
    desc: 'Pay your bills and earn premium rewards at no extra cost. CRED pays for your loyalty.',
  },
  {
    icon: '◉',
    title: 'Curated Experiences',
    desc: 'Access handpicked brands, exclusive deals, and luxury experiences reserved only for members.',
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 overflow-hidden"
      style={{ background: 'var(--cred-dark)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 80% 50%, rgba(200,169,110,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <motion.span
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-6"
              style={{ color: 'var(--cred-gold)' }}
            >
              About CRED
            </motion.span>

            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-black leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                letterSpacing: '-0.03em',
                color: 'var(--cred-white)',
              }}
            >
              not a bank.
              <br />
              <span className="gold-text">not an app.</span>
              <br />
              a club.
            </motion.h2>
          </div>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col justify-center"
          >
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--cred-gray)' }}>
              CRED was built on a simple belief — that good financial behaviour 
              deserves to be rewarded. We built a members-only club for India's 
              most creditworthy individuals.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--cred-gray)' }}>
              Every member earns exclusive access to premium rewards, curated 
              experiences, and financial tools that help them live and spend smarter.
            </p>

            <div
              className="mt-8 p-5 rounded-none"
              style={{ borderLeft: '3px solid var(--cred-gold)', background: 'rgba(200,169,110,0.05)' }}
            >
              <p className="text-sm italic" style={{ color: 'var(--cred-white)' }}>
                "We believe that the people who pay their dues deserve to be celebrated, 
                not taken for granted."
              </p>
              <p className="text-xs mt-3 font-bold uppercase tracking-widest" style={{ color: 'var(--cred-gold)' }}>
                — Kunal Shah, Founder & CEO
              </p>
            </div>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="neopop-card p-8 rounded-none"
            >
              <div
                className="text-4xl mb-6"
                style={{ color: 'var(--cred-gold)' }}
              >
                {pillar.icon}
              </div>
              <h3
                className="text-xl font-black mb-3 tracking-tight"
                style={{ color: 'var(--cred-white)' }}
              >
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--cred-gray)' }}>
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-16 flex flex-wrap justify-center gap-8 items-center"
        >
          {[
            'RBI Regulated',
            'ISO 27001 Certified',
            'PCI DSS Compliant',
            '256-bit SSL Encrypted',
            'SOC 2 Certified',
          ].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest"
              style={{
                border: '1px solid var(--cred-border)',
                color: 'var(--cred-gray)',
              }}
            >
              <span style={{ color: 'var(--cred-gold)' }}>✓</span>
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
