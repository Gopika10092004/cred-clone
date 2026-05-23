import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const rewardBrands = [
  { name: 'Swiggy', discount: 'Up to 30% off', category: 'Food', color: '#FF6900' },
  { name: 'Myntra', discount: 'Flat ₹500 off', category: 'Fashion', color: '#FF3F6C' },
  { name: 'MakeMyTrip', discount: '15% cashback', category: 'Travel', color: '#1A9AEB' },
  { name: 'Zomato', discount: 'Free delivery', category: 'Food', color: '#CB202D' },
  { name: 'Nykaa', discount: 'Up to 25% off', category: 'Beauty', color: '#FC2779' },
  { name: 'Cult.fit', discount: '₹2000 off', category: 'Fitness', color: '#F8931F' },
  { name: 'Amazon', discount: '10% instant off', category: 'Shopping', color: '#FF9900' },
  { name: 'Uber', discount: '₹150 off rides', category: 'Travel', color: '#000' },
];

export default function Rewards() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="rewards" ref={ref} className="py-32 relative overflow-hidden" style={{ background: 'var(--cred-dark)' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(123,94,167,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-6"
              style={{ color: 'var(--cred-gold)' }}
            >
              CRED Rewards
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-black leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--cred-white)' }}
            >
              pay bills.
              <br />
              <span className="gold-text">earn coins.</span>
              <br />
              live better.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-base leading-relaxed mb-8"
              style={{ color: 'var(--cred-gray)' }}
            >
              Every bill you pay earns CRED Coins. Redeem them for exclusive deals
              from 1,200+ premium brands curated just for CRED members.
            </motion.p>

            {/* Coin calculator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="p-6 mb-6"
              style={{ border: '1px solid var(--cred-border)', background: 'rgba(200,169,110,0.04)' }}
            >
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--cred-gray)' }}>
                Example Calculation
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: 'var(--cred-white)' }}>Bill Paid</span>
                <span className="font-black" style={{ color: 'var(--cred-white)', fontFamily: 'Space Mono' }}>₹10,000</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm" style={{ color: 'var(--cred-white)' }}>CRED Coins Earned</span>
                <span className="font-black gold-text" style={{ fontFamily: 'Space Mono' }}>100 Coins</span>
              </div>
              <div className="section-divider my-3" />
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: 'var(--cred-white)' }}>Cash Value</span>
                <span className="font-black text-green-400" style={{ fontFamily: 'Space Mono' }}>₹25</span>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="neopop-btn px-8 py-4 text-sm font-black tracking-widest uppercase"
              style={{ fontFamily: 'Space Mono' }}
            >
              Explore Rewards →
            </motion.button>
          </div>

          {/* Right: brand grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="grid grid-cols-2 gap-3"
          >
            {rewardBrands.map((brand, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="neopop-card p-5 cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div
                  className="w-8 h-8 rounded-full mb-3 flex items-center justify-center text-xs font-black text-white"
                  style={{ background: brand.color }}
                >
                  {brand.name[0]}
                </div>
                <div className="text-sm font-black mb-1" style={{ color: 'var(--cred-white)' }}>
                  {brand.name}
                </div>
                <div className="text-xs gold-text font-bold">{brand.discount}</div>
                <div className="text-[10px] mt-1 uppercase tracking-wider" style={{ color: 'var(--cred-gray)' }}>
                  {brand.category}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
