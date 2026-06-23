import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  isLoading: boolean;
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading, onComplete }) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isLoading) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 400);
      },
    });

    // Animate counter
    const counterObj = { val: 0 };
    tl.to(counterObj, {
      val: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = Math.round(counterObj.val).toString().padStart(3, '0');
        }
      },
    });

    // Animate progress bar
    if (progressRef.current) {
      tl.to(progressRef.current, {
        scaleX: 1,
        duration: 2.4,
        ease: 'power2.inOut',
      }, '<');
    }

    return () => {
      tl.kill();
    };
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Background texture */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-[#2A211C]" />
            {/* Subtle animated gradient */}
            <motion.div
              className="absolute inset-0 opacity-30"
              style={{
                background: 'radial-gradient(ellipse at 50% 50%, #B67C52 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-10">
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Ornamental ring */}
              <motion.div
                className="absolute inset-0 -m-6 rounded-full border border-[#B67C52]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-0 -m-10 rounded-full border border-[#DCCBB0]/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              />

              {/* Logo symbol */}
              <div className="w-20 h-20 flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="40" cy="40" r="38" stroke="#B67C52" strokeWidth="0.5" />
                  <path d="M40 12 L40 68 M26 26 Q40 20 54 26 M26 54 Q40 60 54 54" stroke="#DCCBB0" strokeWidth="0.8" strokeLinecap="round"/>
                  <path d="M22 40 Q31 32 40 40 Q49 48 58 40" stroke="#B67C52" strokeWidth="1" strokeLinecap="round" fill="none"/>
                  <circle cx="40" cy="40" r="3" fill="#B67C52"/>
                  <circle cx="26" cy="26" r="1.5" fill="#DCCBB0" opacity="0.6"/>
                  <circle cx="54" cy="26" r="1.5" fill="#DCCBB0" opacity="0.6"/>
                  <circle cx="26" cy="54" r="1.5" fill="#DCCBB0" opacity="0.6"/>
                  <circle cx="54" cy="54" r="1.5" fill="#DCCBB0" opacity="0.6"/>
                </svg>
              </div>
            </motion.div>

            {/* Restaurant name */}
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#F8F6F1] font-cormorant text-5xl tracking-[0.3em] mb-2"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
              >
                ÉPURE
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="h-px bg-gradient-to-r from-transparent via-[#B67C52] to-transparent mx-auto"
                style={{ width: '120px' }}
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="text-[#DCCBB0] text-xs tracking-[0.4em] mt-3 uppercase"
                style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300 }}
              >
                Est. 2000
              </motion.p>
            </div>

            {/* Loading progress */}
            <div className="w-48 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[#DCCBB0]/40 text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Loading
                </span>
                <span
                  ref={counterRef}
                  className="text-[#B67C52] text-[10px] tracking-widest font-light"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  000
                </span>
              </div>
              <div className="h-px bg-[#DCCBB0]/10 w-full overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full bg-gradient-to-r from-[#B67C52] to-[#DCCBB0]"
                  style={{ transformOrigin: 'left', transform: 'scaleX(0)' }}
                />
              </div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-[#DCCBB0] text-[11px] tracking-[0.25em] uppercase text-center max-w-xs"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Preparing Your Experience
            </motion.p>
          </div>

          {/* Corner decorations */}
          {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute ${pos} w-8 h-8`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.3, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            >
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d={i === 0 ? 'M0 16 L0 0 L16 0' :
                     i === 1 ? 'M32 16 L32 0 L16 0' :
                     i === 2 ? 'M0 16 L0 32 L16 32' :
                     'M32 16 L32 32 L16 32'}
                  stroke="#B67C52"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
