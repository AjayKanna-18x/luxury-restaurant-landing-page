import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Private Events', href: '#events' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 50);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[9999] transition-all duration-300"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #B67C52, #DCCBB0)',
        }}
      />

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'rgba(248, 246, 241, 0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(182, 124, 82, 0.1)',
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="relative z-10"
            data-cursor-text="Home"
          >
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
                <circle cx="16" cy="16" r="14.5" stroke="#B67C52" strokeWidth="0.5"/>
                <path d="M16 5 L16 27 M10 10 Q16 8 22 10 M10 22 Q16 24 22 22" stroke="#2A211C" strokeWidth="0.8" strokeLinecap="round"/>
                <path d="M9 16 Q12.5 13 16 16 Q19.5 19 23 16" stroke="#B67C52" strokeWidth="0.8" strokeLinecap="round" fill="none"/>
                <circle cx="16" cy="16" r="1.5" fill="#B67C52"/>
              </svg>
              <span
                className={`text-xl tracking-[0.25em] font-light transition-colors duration-300 ${
                  scrolled ? 'text-[#2A211C]' : 'text-[#F8F6F1]'
                }`}
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                ÉPURE
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 relative group ${
                  scrolled ? 'text-[#2A211C]/70 hover:text-[#2A211C]' : 'text-[#F8F6F1]/70 hover:text-[#F8F6F1]'
                }`}
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#B67C52] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#reservation"
              data-cursor-text="Reserve"
              className="px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300"
              style={{
                fontFamily: 'Manrope, sans-serif',
                background: 'linear-gradient(135deg, #B67C52, #C8956E)',
                color: '#F8F6F1',
                borderRadius: '1px',
              }}
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-10 p-2"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className={`block h-px w-full transition-colors duration-300 ${scrolled || menuOpen ? 'bg-[#2A211C]' : 'bg-[#F8F6F1]'}`}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className={`block h-px w-full transition-colors duration-300 ${scrolled || menuOpen ? 'bg-[#2A211C]' : 'bg-[#F8F6F1]'}`}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className={`block h-px w-full transition-colors duration-300 ${scrolled || menuOpen ? 'bg-[#2A211C]' : 'bg-[#F8F6F1]'}`}
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[998] flex flex-col justify-center px-10"
            style={{ background: '#2A211C' }}
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#F8F6F1] font-light border-b border-[#B67C52]/20 pb-4"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#reservation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setMenuOpen(false)}
                className="mt-6 px-8 py-4 text-center text-[11px] tracking-[0.25em] uppercase text-[#F8F6F1]"
                style={{ background: 'linear-gradient(135deg, #B67C52, #C8956E)', fontFamily: 'Manrope, sans-serif' }}
              >
                Reserve Your Table
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
