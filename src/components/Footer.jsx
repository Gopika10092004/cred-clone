import { motion } from 'framer-motion';
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';

const footerLinks = {
  Products: ['Credit Card Bills', 'CRED UPI', 'CRED Cash', 'CRED Coins', 'CRED Store'],
  Company: ['About Us', 'Careers', 'Blog', 'Press', 'Investors'],
  Support: ['Help Center', 'Contact Us', 'Report an Issue', 'Status'],
  Legal: ['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Grievance Redressal'],
};

const socials = [
  { icon: FiTwitter, label: 'Twitter', href: '#' },
  { icon: FiInstagram, label: 'Instagram', href: '#' },
  { icon: FiLinkedin, label: 'LinkedIn', href: '#' },
  { icon: FiYoutube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid var(--cred-border)' }}>
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Top row */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-8 h-8 flex items-center justify-center font-black text-black text-sm"
                style={{ background: 'var(--cred-gold)', fontFamily: 'Space Mono' }}
              >
                C
              </div>
              <span
                className="text-xl font-black tracking-[0.2em]"
                style={{ fontFamily: 'Space Mono', color: 'var(--cred-white)' }}
              >
                CRED
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--cred-gray)' }}>
              A members-only club for India's most creditworthy individuals.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-200"
                  style={{ border: '1px solid var(--cred-border)', color: 'var(--cred-gray)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--cred-gold)';
                    e.currentTarget.style.color = 'var(--cred-gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--cred-border)';
                    e.currentTarget.style.color = 'var(--cred-gray)';
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-black uppercase tracking-[0.25em] mb-5"
                style={{ color: 'var(--cred-gold)' }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200"
                      style={{ color: 'var(--cred-gray)' }}
                      onMouseEnter={(e) => (e.target.style.color = 'var(--cred-white)')}
                      onMouseLeave={(e) => (e.target.style.color = 'var(--cred-gray)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-divider mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs" style={{ color: 'var(--cred-gray)' }}>
            © {new Date().getFullYear()} Dreamplug Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors duration-200"
                style={{ color: 'var(--cred-gray)' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--cred-gold)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--cred-gray)')}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs" style={{ color: 'var(--cred-gray)' }}>
              All Systems Operational
            </span>
          </div>
        </div>

        {/* Watermark */}
        <div className="mt-14 text-center">
          <span
            className="font-black tracking-[0.4em] opacity-5 select-none"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', color: 'var(--cred-white)' }}
          >
            CRED
          </span>
        </div>
      </div>
    </footer>
  );
}
