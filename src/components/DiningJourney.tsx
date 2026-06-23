import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  { n: '01', title: 'Reservation', sub: 'The First Touch', desc: 'Our concierge personalizes every detail based on your preferences and occasion.' },
  { n: '02', title: 'Arrival', sub: 'First Impressions', desc: 'Valet service, a warm greeting by name, and the immediate sense of being somewhere extraordinary.' },
  { n: '03', title: 'Welcome', sub: 'Setting the Tone', desc: 'Amuse-bouches by Chef Moreau, paired with a vintage Champagne selected for your palate.' },
  { n: '04', title: 'Tasting', sub: 'The Heart of It', desc: 'A multi-course journey through the season\'s finest — each course a story, each bite a revelation.' },
  { n: '05', title: 'Dessert Ritual', sub: 'Sweet Culmination', desc: 'Theatrical dessert, tableside preparation, and petit fours crafted with obsessive care.' },
  { n: '06', title: 'Farewell Gift', sub: 'A Memory to Keep', desc: 'House-made confections, a signed recipe card, and an invitation for your next chapter.' },
];

const DiningJourney: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#E8E2D8' }}>
      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="text-center mb-20 lg:mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>The Complete Experience</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#2A211C', lineHeight: 1.05,
          }}>
            Your Dining{' '}
            <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', background: 'linear-gradient(135deg, #B67C52, #C8956E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Journey</em>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative text-center"
            >
              {/* Number + connector line */}
              <div className="relative mb-8">
                <div className="mx-auto w-24 h-24 lg:w-28 lg:h-28 flex flex-col items-center justify-center relative z-10 border border-[#2A211C]/10 group-hover:border-[#B67C52]/30 transition-all duration-500" style={{ background: 'rgba(248,246,241,0.75)', backdropFilter: 'blur(10px)' }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600" style={{ background: 'linear-gradient(135deg, rgba(182,124,82,0.06), transparent)' }} />
                  <span className="relative z-10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, color: '#B67C52', lineHeight: 1 }}>{s.n}</span>
                </div>
                {/* Connector */}
                {i < 5 && <div className="hidden lg:block absolute top-1/2 left-full w-full h-px bg-[#2A211C]/8" style={{ transform: 'translateY(-50%)' }} />}
              </div>

              {/* Title */}
              <h3 className="group-hover:text-[#B67C52] transition-colors duration-400" style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', fontWeight: 500, color: '#2A211C', lineHeight: 1.15,
              }}>{s.title}</h3>

              {/* Subtitle */}
              <div className="mt-1.5 mb-4" style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(182,124,82,0.5)',
              }}>{s.sub}</div>

              {/* Description */}
              <p style={{
                fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.8rem', lineHeight: 1.7, color: 'rgba(42,33,28,0.4)',
              }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9 }} className="text-center mt-20">
          <a href="#reservation" className="inline-flex items-center gap-4 group" style={{
            fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#2A211C',
          }}>
            <span className="group-hover:text-[#B67C52] transition-colors">Begin Your Journey</span>
            <span className="h-px w-10 bg-[#B67C52] group-hover:w-20 transition-all duration-600" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default DiningJourney;
