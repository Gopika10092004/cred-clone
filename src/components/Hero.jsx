import { motion } from 'framer-motion';
import { FiArrowRight, FiStar } from 'react-icons/fi';

const FloatingCard = ({ style, delay = 0, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
    className="glass rounded-2xl p-4 absolute"
    style={style}
  >
    {children}
  </motion.div>
);

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'var(--cred-black)' }}
    >
      {/* Background gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% -10%, rgba(200,169,110,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute"
        style={{
          top: '30%',
          left: '-10%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(123,94,167,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'glow-pulse 4s ease-in-out infinite',
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: '10%',
          right: '-5%',
          width: '35vw',
          height: '35vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'glow-pulse 5s ease-in-out infinite 2s',
        }}
      />

      {/* Floating UI cards */}
      <FloatingCard
        delay={1.2}
        style={{ top: '18%', left: '6%', width: '200px' }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black"
            style={{ background: 'var(--cred-gold)' }}
          >
            AK
          </div>
          <div>
            <div className="text-xs font-semibold" style={{ color: 'var(--cred-white)' }}>Arjun K.</div>
            <div className="text-xs" style={{ color: 'var(--cred-gray)' }}>Credit Score</div>
          </div>
        </div>
        <div className="text-2xl font-black gold-text">796</div>
        <div className="text-xs mt-1" style={{ color: '#00d4aa' }}>▲ Excellent</div>
      </FloatingCard>

      <FloatingCard
        delay={1.4}
        style={{ top: '25%', right: '6%', width: '190px' }}
      >
        <div className="text-xs mb-2 font-medium uppercase tracking-widest" style={{ color: 'var(--cred-gray)' }}>Rewards Earned</div>
        <div className="text-2xl font-black gold-text">₹4,820</div>
        <div className="text-xs mt-1" style={{ color: 'var(--cred-gray)' }}>This month · CRED Coins</div>
      </FloatingCard>

      <FloatingCard
        delay={1.6}
        style={{ bottom: '22%', left: '5%', width: '210px' }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium" style={{ color: 'var(--cred-gray)' }}>Bill Paid</span>
        </div>
        <div className="text-sm font-bold" style={{ color: 'var(--cred-white)' }}>HDFC Credit Card</div>
        <div className="text-xl font-black" style={{ color: 'var(--cred-white)' }}>₹12,400</div>
        <div className="text-xs mt-1" style={{ color: '#00d4aa' }}>+240 CRED Coins earned</div>
      </FloatingCard>

      <FloatingCard
        delay={1.8}
        style={{ bottom: '28%', right: '5%', width: '180px' }}
      >
        <div className="flex gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} size={10} fill="#c8a96e" color="#c8a96e" />
          ))}
        </div>
        <div className="text-xs font-bold" style={{ color: 'var(--cred-white)' }}>App Store Rating</div>
        <div className="text-2xl font-black gold-text">4.9</div>
        <div className="text-xs" style={{ color: 'var(--cred-gray)' }}>2M+ reviews</div>
      </FloatingCard>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{
            background: 'rgba(200,169,110,0.1)',
            border: '1px solid rgba(200,169,110,0.3)',
            color: 'var(--cred-gold)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Members-only club · By invite only
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-black leading-none mb-6"
          style={{
            fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            letterSpacing: '-0.03em',
          }}
        >
          <span style={{ color: 'var(--cred-white)' }}>rewarding</span>
          <br />
          <span className="gold-text">good money</span>
          <br />
          <span style={{ color: 'var(--cred-white)' }}>habits.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--cred-gray)' }}
        >
          CRED is a members-only club for India's most creditworthy individuals.
          Pay bills, earn rewards, and unlock premium experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            className="neopop-btn px-8 py-4 text-sm font-black tracking-[0.15em] uppercase flex items-center gap-3 rounded-none"
            style={{ fontFamily: 'Space Mono' }}
          >
            Join CRED
            <FiArrowRight size={16} />
          </button>
          <button
            className="px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-colors duration-200"
            style={{
              border: '1px solid var(--cred-border)',
              color: 'var(--cred-gray)',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--cred-gold)';
              e.currentTarget.style.color = 'var(--cred-gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--cred-border)';
              e.currentTarget.style.color = 'var(--cred-gray)';
            }}
          >
            See How It Works
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-20 grid grid-cols-3 gap-0 max-w-2xl mx-auto"
          style={{ borderTop: '1px solid var(--cred-border)', borderBottom: '1px solid var(--cred-border)' }}
        >
          {[
            { num: '10M+', label: 'Members' },
            { num: '₹5000Cr+', label: 'Bills Paid' },
            { num: '1200+', label: 'Rewards' },
          ].map((stat, i) => (
            <div
              key={i}
              className="py-5 text-center"
              style={{
                borderRight: i < 2 ? '1px solid var(--cred-border)' : 'none',
              }}
            >
              <div className="text-xl md:text-2xl font-black gold-text">{stat.num}</div>
              <div className="text-xs mt-1 uppercase tracking-widest" style={{ color: 'var(--cred-gray)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.3em]" style={{ color: 'var(--cred-gray)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, var(--cred-gold), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
