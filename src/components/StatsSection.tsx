import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 25, suffix: '', label: 'Years', detail: 'of culinary legacy' },
  { value: 3, suffix: '', label: 'Michelin Stars', detail: 'world-class recognition' },
  { value: 50, suffix: 'K+', label: 'Guests', detail: 'memories crafted' },
  { value: 100, suffix: '+', label: 'Creations', detail: 'signature dishes' },
];

const AnimatedCounter: React.FC<{ value: number; suffix: string; active: boolean }> = ({ value, suffix, active }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 2200, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 4)) * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, value]);
  return <>{count}{suffix}</>;
};

const StatsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-0 overflow-hidden" id="experience" style={{ background: '#2A211C' }}>
      <div ref={ref} className="relative max-w-[1600px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative text-center py-20 lg:py-28 px-6 border-r border-b border-[#DCCBB0]/8 last:border-r-0 lg:border-b-0"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: 'radial-gradient(circle at center, rgba(182,124,82,0.06), transparent 70%)' }} />

              {/* Big number */}
              <div className="relative z-10" style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(3.5rem, 6vw, 6rem)',
                fontWeight: 300, lineHeight: 1, color: '#F8F6F1',
              }}>
                <AnimatedCounter value={s.value} suffix={s.suffix} active={inView} />
              </div>

              {/* Decorative line */}
              <div className="mx-auto my-5 h-px w-10 bg-gradient-to-r from-transparent via-[#B67C52] to-transparent opacity-60" />

              {/* Label */}
              <div style={{
                fontFamily: 'Manrope, sans-serif', fontWeight: 600,
                fontSize: '11px', letterSpacing: '0.25em',
                textTransform: 'uppercase', color: '#B67C52',
              }}>{s.label}</div>

              {/* Detail */}
              <div className="mt-2" style={{
                fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                fontSize: '1rem', color: 'rgba(220,203,176,0.4)',
              }}>{s.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
