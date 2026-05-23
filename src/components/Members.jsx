import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

function Counter({ target, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const reviews = [
  {
    name: 'Priya Sharma',
    city: 'Mumbai',
    rating: 5,
    text: 'CRED changed how I manage my credit cards. The rewards alone have saved me thousands every month.',
    initials: 'PS',
  },
  {
    name: 'Rahul Mehta',
    city: 'Bangalore',
    rating: 5,
    text: 'The credit score tracking feature is phenomenal. I went from 720 to 790 in just 6 months following their tips.',
    initials: 'RM',
  },
  {
    name: 'Ananya Krishnan',
    city: 'Chennai',
    rating: 5,
    text: 'Love the exclusivity. Every reward feels premium. This is not your average cashback app.',
    initials: 'AK',
  },
  {
    name: 'Vikram Nair',
    city: 'Delhi',
    rating: 5,
    text: 'The UPI feature is seamless. Combined with CRED Coins, every payment feels rewarding.',
    initials: 'VN',
  },
];

export default function Members() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="members" ref={ref} className="py-32" style={{ background: 'var(--cred-dark)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-6"
            style={{ color: 'var(--cred-gold)' }}
          >
            Member Statistics
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-black leading-none mb-5"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em', color: 'var(--cred-white)' }}
          >
            numbers that
            <br />
            <span className="gold-text">speak for themselves.</span>
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 mb-24"
          style={{ border: '1px solid var(--cred-border)' }}
        >
          {[
            { label: 'Creditworthy Members', target: 10, suffix: 'M+', prefix: '' },
            { label: 'Bills Paid (Crores)', target: 5000, suffix: 'Cr+', prefix: '₹' },
            { label: 'Rewards Distributed', target: 1200, suffix: '+', prefix: '' },
            { label: 'App Store Rating', target: 4.9, suffix: '', prefix: '' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="py-10 px-6 text-center"
              style={{ borderRight: i < 3 ? '1px solid var(--cred-border)' : 'none' }}
            >
              <div
                className="text-3xl md:text-4xl font-black mb-2 gold-text"
                style={{ fontFamily: 'Space Mono' }}
              >
                <Counter
                  target={stat.target}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </div>
              <div className="text-xs uppercase tracking-widest" style={{ color: 'var(--cred-gray)' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* App ratings */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {[
            { store: 'App Store', rating: '4.9', reviews: '2.1M+ Reviews', icon: '🍎' },
            { store: 'Google Play', rating: '4.8', reviews: '5.4M+ Reviews', icon: '▶' },
          ].map((store, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.15 }}
              className="neopop-card p-8 flex items-center gap-6"
            >
              <div
                className="w-16 h-16 flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: 'rgba(200,169,110,0.1)', border: '1px solid var(--cred-border)' }}
              >
                {store.icon}
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--cred-gray)' }}>
                  {store.store}
                </div>
                <div className="text-4xl font-black gold-text mb-1" style={{ fontFamily: 'Space Mono' }}>
                  {store.rating}
                </div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, j) => (
                    <FiStar key={j} size={12} fill="#c8a96e" color="#c8a96e" />
                  ))}
                </div>
                <div className="text-xs" style={{ color: 'var(--cred-gray)' }}>{store.reviews}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="neopop-card p-6"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <FiStar key={j} size={11} fill="#c8a96e" color="#c8a96e" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--cred-gray)' }}>
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 flex items-center justify-center text-xs font-black"
                  style={{ background: 'var(--cred-gold)', color: '#000' }}
                >
                  {review.initials}
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: 'var(--cred-white)' }}>
                    {review.name}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--cred-gray)' }}>{review.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
