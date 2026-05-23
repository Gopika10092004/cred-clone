import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Features', 'Rewards', 'Security', 'Members', 'About'];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        background: scrolled
          ? 'rgba(10,10,10,0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid #1e1e1e' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div
            className="w-8 h-8 flex items-center justify-center font-black text-black text-sm"
            style={{ background: 'var(--cred-gold)', fontFamily: 'Space Mono' }}
          >
            C
          </div>
          <span
            className="text-xl font-black tracking-[0.2em] text-white"
            style={{ fontFamily: 'Space Mono' }}
          >
            CRED
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium tracking-widest uppercase transition-colors duration-200"
              style={{ color: 'var(--cred-gray)' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--cred-gold)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--cred-gray)')}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            className="neopop-btn px-5 py-2 text-sm font-bold tracking-widest uppercase"
            style={{ fontFamily: 'Space Mono' }}
          >
            Get Invite
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(10,10,10,0.98)', borderTop: '1px solid #1e1e1e' }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm font-medium tracking-widest uppercase"
                  style={{ color: 'var(--cred-gray)' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <button className="neopop-btn px-5 py-3 text-sm font-bold tracking-widest uppercase mt-2">
                Get Invite
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
