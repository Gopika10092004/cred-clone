import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiLock, FiShield, FiEye, FiDatabase, FiAlertCircle, FiKey } from 'react-icons/fi';

const securityFeatures = [
  {
    icon: FiLock,
    title: '256-bit SSL Encryption',
    desc: 'Every transaction and data transfer uses bank-grade encryption. Your data is completely secure.',
  },
  {
    icon: FiShield,
    title: 'Real-time Fraud Detection',
    desc: 'Our AI-powered systems monitor every activity to detect and block suspicious transactions instantly.',
  },
  {
    icon: FiEye,
    title: 'Zero Data Selling',
    desc: 'We never sell your financial data to third parties. Ever. Your privacy is non-negotiable.',
  },
  {
    icon: FiDatabase,
    title: 'Secure Data Storage',
    desc: 'All your data is stored in ISO 27001 certified, RBI-compliant data centers with 24/7 monitoring.',
  },
  {
    icon: FiAlertCircle,
    title: 'Instant Alerts',
    desc: 'Get notified for every action on your account in real-time. Nothing happens without your knowledge.',
  },
  {
    icon: FiKey,
    title: 'Multi-factor Auth',
    desc: 'Biometric authentication, OTPs, and PIN protection — multiple layers keep your account fortress-safe.',
  },
];

export default function Security() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="security" ref={ref} className="py-32 relative overflow-hidden" style={{ background: 'var(--cred-black)' }}>
      {/* BG effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(0,212,170,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-6"
            style={{ color: '#00d4aa' }}
          >
            Security & Trust
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-black leading-none mb-5"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em', color: 'var(--cred-white)' }}
          >
            your money.
            <br />
            <span style={{ color: '#00d4aa' }}>your fortress.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto text-base"
            style={{ color: 'var(--cred-gray)' }}
          >
            Security isn't a feature for us. It's the foundation everything is built on.
          </motion.p>
        </div>

        {/* Central shield */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="relative">
            <div
              className="w-40 h-40 flex items-center justify-center"
              style={{
                background: 'rgba(0,212,170,0.08)',
                border: '1px solid rgba(0,212,170,0.3)',
                clipPath: 'polygon(50% 0%, 100% 20%, 100% 80%, 50% 100%, 0% 80%, 0% 20%)',
              }}
            >
              <FiShield size={56} color="#00d4aa" />
            </div>
            {/* Ripple rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full"
                style={{
                  border: '1px solid rgba(0,212,170,0.2)',
                  top: `${-ring * 16}px`,
                  left: `${-ring * 16}px`,
                  right: `${-ring * 16}px`,
                  bottom: `${-ring * 16}px`,
                }}
                animate={{ opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 3, delay: ring * 0.5, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {securityFeatures.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="neopop-card p-7 group cursor-default"
              >
                <div
                  className="w-11 h-11 flex items-center justify-center mb-5"
                  style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)' }}
                >
                  <Icon size={20} color="#00d4aa" />
                </div>
                <h3 className="text-base font-black mb-2" style={{ color: 'var(--cred-white)' }}>
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--cred-gray)' }}>
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-12 p-6 text-center"
          style={{
            border: '1px solid rgba(0,212,170,0.2)',
            background: 'rgba(0,212,170,0.04)',
          }}
        >
          <p className="text-sm font-semibold" style={{ color: '#00d4aa' }}>
            ₹1 Crore Insurance Cover on Every Transaction · Powered by RBI-Licensed Payment Infrastructure
          </p>
        </motion.div>
      </div>
    </section>
  );
}
