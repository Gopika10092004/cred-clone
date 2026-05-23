import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight, FiSmartphone } from 'react-icons/fi';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="py-32 relative overflow-hidden"
      style={{ background: 'var(--cred-dark)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(200,169,110,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-8"
            style={{ color: 'var(--cred-gold)' }}
          >
            Ready to Join?
          </span>
          <h2
            className="font-black leading-none mb-6"
            style={{
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              letterSpacing: '-0.03em',
              color: 'var(--cred-white)',
            }}
          >
            you've earned
            <br />
            <span className="gold-text">this invite.</span>
          </h2>
          <p className="text-lg mb-12 max-w-lg mx-auto" style={{ color: 'var(--cred-gray)' }}>
            Join 10 million creditworthy Indians who are already earning rewards 
            for their good financial habits.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <button
              className="neopop-btn px-10 py-5 text-base font-black tracking-[0.1em] uppercase flex items-center justify-center gap-3"
              style={{ fontFamily: 'Space Mono' }}
            >
              <FiSmartphone size={18} />
              Download the App
              <FiArrowRight size={18} />
            </button>
          </div>

          {/* Download badges */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            {[
              { store: 'App Store', sub: 'Download on the', icon: '🍎' },
              { store: 'Google Play', sub: 'Get it on', icon: '▶' },
            ].map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-3 cursor-pointer transition-all duration-200"
                style={{
                  border: '1px solid var(--cred-border)',
                  background: 'rgba(255,255,255,0.03)',
                  minWidth: '180px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--cred-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--cred-border)';
                }}
              >
                <span className="text-2xl">{badge.icon}</span>
                <div className="text-left">
                  <div className="text-xs" style={{ color: 'var(--cred-gray)' }}>{badge.sub}</div>
                  <div className="text-sm font-black" style={{ color: 'var(--cred-white)' }}>{badge.store}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Fine print */}
          <p className="mt-8 text-xs" style={{ color: 'var(--cred-gray)' }}>
            Invite-only. Credit score check required. CRED is free to use.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
