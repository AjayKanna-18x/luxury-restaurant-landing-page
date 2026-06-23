import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';

const HERO_BG = 'https://images.pexels.com/photos/8856502/pexels-photo-8856502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 250]);
  const overlayOpacity = useTransform(scrollY, [0, 600], [0.5, 0.9]);
  const contentY = useTransform(scrollY, [0, 700], [0, 150]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.8 });
      tl.fromTo('.hero-badge', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' });
      tl.fromTo('.hero-line-1', { opacity: 0, y: 100, rotateX: 20 }, { opacity: 1, y: 0, rotateX: 0, duration: 1.4, ease: 'power4.out' }, '-=0.6');
      tl.fromTo('.hero-line-2', { opacity: 0, y: 120, rotateX: 20 }, { opacity: 1, y: 0, rotateX: 0, duration: 1.4, ease: 'power4.out' }, '-=1.1');
      tl.fromTo('.hero-deco', { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 1, ease: 'power3.out' }, '-=1');
      tl.fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.8');
      tl.fromTo('.hero-btn', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out' }, '-=0.6');
      tl.fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.3');
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    dur: Math.random() * 18 + 12,
    delay: Math.random() * 12,
    color: Math.random() > 0.4 ? 'rgba(182,124,82,0.3)' : 'rgba(220,203,176,0.2)',
  }));

  return (
    <section ref={heroRef} className="relative w-full h-screen min-h-[750px] overflow-hidden" id="hero">
      {/* Parallax BG */}
      <motion.div className="absolute inset-0 w-full h-[130%] -top-[15%]" style={{ y: bgY }}>
        <img src={HERO_BG} alt="Fine dining" className="w-full h-full object-cover" />
      </motion.div>

      {/* Overlays */}
      <motion.div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(26,26,26,0.25) 0%, rgba(42,33,28,0.55) 40%, rgba(26,26,26,0.88) 100%)',
        opacity: overlayOpacity,
      }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(26,26,26,0.5) 100%)' }} />

      {/* Particles */}
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left, width: p.size, height: p.size,
          background: p.color,
          animationDuration: `${p.dur}s`,
          animationDelay: `${p.delay}s`,
        }} />
      ))}

      {/* Content */}
      <motion.div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6" style={{ y: contentY, opacity: contentOpacity }}>

        {/* Badge */}
        <div className="hero-badge opacity-0 mb-10">
          <div className="flex items-center gap-5">
            <span className="h-px w-16 bg-[#B67C52]/60" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 400, fontSize: '11px', letterSpacing: '0.35em', color: '#DCCBB0', textTransform: 'uppercase' }}>
              An Experience Beyond Dining
            </span>
            <span className="h-px w-16 bg-[#B67C52]/60" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="relative mb-8" style={{ perspective: '1200px' }}>
          <div className="overflow-hidden pb-2">
            <span className="hero-line-1 block opacity-0 text-[#F8F6F1]" style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(3.2rem, 9vw, 9.5rem)',
              fontWeight: 300, lineHeight: 0.92, letterSpacing: '-0.02em',
            }}>
              The Art of Taste,
            </span>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="hero-line-2 block opacity-0" style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(3.2rem, 9vw, 9.5rem)',
              fontWeight: 400, lineHeight: 0.92, letterSpacing: '-0.02em',
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #F8F6F1 20%, #DCCBB0 60%, #B67C52)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Reimagined
            </span>
          </div>
          <div className="hero-deco opacity-0 mt-5 flex justify-center">
            <span className="block h-px w-40 bg-gradient-to-r from-transparent via-[#B67C52] to-transparent" />
          </div>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle opacity-0 max-w-2xl mb-12" style={{
          fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
          fontSize: 'clamp(1.05rem, 2vw, 1.35rem)', fontWeight: 300,
          color: 'rgba(220,203,176,0.8)', lineHeight: 1.7, letterSpacing: '0.02em',
        }}>
          A destination where extraordinary cuisine, timeless design,<br className="hidden md:inline" />
          and unforgettable moments come together.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <a href="#reservation" data-cursor-text="Book" className="hero-btn opacity-0 group relative overflow-hidden px-12 py-5" style={{ borderRadius: 0 }}>
            <div className="absolute inset-0 transition-transform duration-600 group-hover:scale-[1.03]" style={{ background: 'linear-gradient(135deg, #B67C52, #C8956E)' }} />
            <span className="relative" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F8F6F1' }}>
              Reserve Your Table
            </span>
          </a>
          <a href="#experience" data-cursor-text="Explore" className="hero-btn opacity-0 group px-12 py-5 border border-[#F8F6F1]/25 hover:border-[#B67C52]/60 transition-all duration-500" style={{ borderRadius: 0 }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#F8F6F1' }}>
              Discover The Experience
            </span>
          </a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="scroll-indicator opacity-0 absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          <svg width="20" height="36" viewBox="0 0 20 36" fill="none">
            <rect x="1" y="1" width="18" height="34" rx="9" stroke="#DCCBB0" strokeOpacity="0.35" strokeWidth="1" />
            <motion.circle cx="10" cy="10" r="2" fill="#B67C52" animate={{ cy: [10, 22, 10], opacity: [1, 0.3, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
          </svg>
        </motion.div>
        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.35em', color: 'rgba(220,203,176,0.4)', textTransform: 'uppercase' }}>Scroll to explore</span>
      </div>

      {/* Side accents */}
      <div className="absolute top-28 left-10 z-10 hidden lg:flex flex-col items-center gap-3">
        <span className="block w-px h-20 bg-gradient-to-b from-[#B67C52]/50 to-transparent" />
        <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.3em', color: 'rgba(220,203,176,0.25)', textTransform: 'uppercase' }}>
          Est. 2000
        </span>
      </div>
      <div className="absolute top-28 right-10 z-10 hidden lg:flex flex-col items-center gap-3">
        <span className="block w-px h-20 bg-gradient-to-b from-[#B67C52]/50 to-transparent" />
        <span style={{ writingMode: 'vertical-rl', fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.3em', color: 'rgba(220,203,176,0.25)', textTransform: 'uppercase' }}>
          New York
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
