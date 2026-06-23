import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BG = 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1920';

const AmbientQuote: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-48 lg:py-56 overflow-hidden" style={{ background: '#2A211C' }}>
      <motion.div className="absolute inset-0 w-full h-[130%] -top-[15%]" style={{ y: bgY }}>
        <img src={BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'rgba(42,33,28,0.84)' }} />
      </motion.div>

      <motion.div style={{ y: textY, opacity }} className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        {/* Ornament */}
        <div className="flex items-center justify-center gap-6 mb-14">
          <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent to-[#B67C52]/40" />
          <svg viewBox="0 0 20 20" className="w-5 h-5" fill="none"><path d="M10 0l2.5 6.3L19 7.2l-5 4.9 1.2 6.9-5.2-2.7L4.8 19l1.2-6.9-5-4.9 6.5-0.9z" stroke="#B67C52" strokeWidth="0.6" fill="rgba(182,124,82,0.08)" /></svg>
          <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent to-[#B67C52]/40" />
        </div>

        {/* Large BG quote mark */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 select-none pointer-events-none" style={{
          fontFamily: 'Playfair Display, serif', fontSize: '22vw', color: 'rgba(182,124,82,0.04)', lineHeight: 0.7, fontStyle: 'italic',
        }}>"</div>

        <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1 }}>
          <p style={{
            fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
            fontSize: 'clamp(1.8rem, 4.5vw, 3.8rem)', fontWeight: 400,
            lineHeight: 1.3, color: '#F8F6F1', marginBottom: 32,
          }}>
            "Cuisine is not merely food — it is the language through which we express care, culture, and the profound joy of being alive."
          </p>
          <div className="flex items-center justify-center gap-5">
            <span className="h-px w-10 bg-[#B67C52]" />
            <cite style={{
              fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px',
              letterSpacing: '0.3em', textTransform: 'uppercase', color: '#B67C52', fontStyle: 'normal',
            }}>Chef Laurent Moreau</cite>
            <span className="h-px w-10 bg-[#B67C52]" />
          </div>
        </motion.blockquote>

        {/* Press logos */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
          {['The New York Times', 'Michelin Guide', 'Food & Wine', 'Condé Nast Traveler'].map(p => (
            <span key={p} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(220,203,176,0.18)' }}>{p}</span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AmbientQuote;
