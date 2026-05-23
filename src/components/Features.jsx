import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiCreditCard, FiGift, FiTrendingUp, FiSend,
  FiDollarSign, FiAward, FiShield, FiZap,
} from 'react-icons/fi';

const features = [
  {
    icon: FiCreditCard,
    title: 'Bill Payments',
    tag: 'Core',
    desc: 'Pay all your credit card bills in one place. No more missed deadlines, no more penalties.',
    highlight: '₹0 convenience fee',
    color: '#c8a96e',
  },
  {
    icon: FiGift,
    title: 'CRED Rewards',
    tag: 'Exclusive',
    desc: 'Every rupee you pay earns CRED Coins. Redeem for exclusive deals from 1,500+ brands.',
    highlight: '10x rewards on bills',
    color: '#7b5ea7',
  },
  {
    icon: FiTrendingUp,
    title: 'Credit Score',
    tag: 'Free',
    desc: 'Track your credit score for free. Get insights on how to improve and maintain it.',
    highlight: 'Updated monthly',
    color: '#00d4aa',
  },
  {
    icon: FiSend,
    title: 'CRED UPI',
    tag: 'New',
    desc: 'Send money, split bills, and pay anyone using CRED\'s secure UPI infrastructure.',
    highlight: 'Instant transfers',
    color: '#e8c98e',
  },
  {
    icon: FiDollarSign,
    title: 'CRED Cash',
    tag: 'Premium',
    desc: 'Get instant personal loans at competitive rates. No paperwork, no branch visits.',
    highlight: 'Up to ₹5 Lakhs',
    color: '#c8a96e',
  },
  {
    icon: FiAward,
    title: 'CRED Coins',
    tag: 'Loyalty',
    desc: 'Our proprietary loyalty currency. Earn, stack, and redeem for things you actually want.',
    highlight: '1 Coin = ₹0.25',
    color: '#7b5ea7',
  },
  {
    icon: FiShield,
    title: 'Secure Payments',
    tag: 'Protected',
    desc: 'Every transaction is protected with military-grade encryption and real-time fraud detection.',
    highlight: '₹1Cr insurance cover',
    color: '#00d4aa',
  },
  {
    icon: FiZap,
    title: 'Instant Cashback',
    tag: 'Hot',
    desc: 'Get instant cashback on partner brands. The best deals appear only inside CRED.',
    highlight: 'Up to 30% off',
    color: '#e8c98e',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState(null);

  return (
    <section id="features" ref={ref} className="py-32" style={{ background: 'var(--cred-black)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-6"
            style={{ color: 'var(--cred-gold)' }}
          >
            What CRED Offers
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-black leading-none mb-5"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
          >
            <span style={{ color: 'var(--cred-white)' }}>everything you need,</span>
            <br />
            <span className="gold-text">nothing you don't.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto text-base"
            style={{ color: 'var(--cred-gray)' }}
          >
            A complete financial platform designed for people who take their finances seriously.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="neopop-card p-6 cursor-pointer rounded-none group"
                style={{
                  borderColor: hovered === i ? f.color + '44' : 'var(--cred-border)',
                  transition: 'all 0.3s ease',
                }}
              >
                {/* Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-none"
                    style={{ background: f.color + '18' }}
                  >
                    <Icon size={18} style={{ color: f.color }} />
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2 py-1"
                    style={{
                      background: f.color + '15',
                      color: f.color,
                      border: `1px solid ${f.color}33`,
                    }}
                  >
                    {f.tag}
                  </span>
                </div>

                <h3
                  className="text-base font-black mb-2 tracking-tight"
                  style={{ color: 'var(--cred-white)' }}
                >
                  {f.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--cred-gray)' }}>
                  {f.desc}
                </p>

                <div
                  className="text-xs font-bold py-1 px-2 inline-block"
                  style={{
                    background: f.color + '12',
                    color: f.color,
                    borderLeft: `2px solid ${f.color}`,
                  }}
                >
                  {f.highlight}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
