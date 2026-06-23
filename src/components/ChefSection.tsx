import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const CHEF_IMG = 'https://images.pexels.com/photos/28703283/pexels-photo-28703283.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=750';

const awards = [
  { yr: '2024', t: 'James Beard Outstanding Chef', o: 'James Beard Foundation' },
  { yr: '2023', t: '3 Michelin Stars', o: 'Michelin Guide New York' },
  { yr: '2022', t: "World's 50 Best #4", o: 'San Pellegrino' },
  { yr: '2020', t: 'Chef of the Year', o: 'Food & Wine Magazine' },
];

const timeline = [
  { yr: '1995', ev: 'Trained under Paul Bocuse, Lyon' },
  { yr: '2001', ev: 'Head Chef, Le Grand Véfour, Paris' },
  { yr: '2008', ev: 'Opened Épure, New York' },
  { yr: '2015', ev: 'First Michelin Star' },
  { yr: '2023', ev: 'Three Michelin Stars' },
];

const ChefSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={ref} className="relative py-36 lg:py-48 overflow-hidden" style={{ background: '#2A211C' }}>
      {/* Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 80px, rgba(182,124,82,0.2) 80px, rgba(182,124,82,0.2) 81px)',
      }} />

      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-20">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center gap-4 mb-5">
              <span className="h-px w-12 bg-[#B67C52]" />
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>The Culinary Mind</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#F8F6F1', lineHeight: 1.05,
            }}>
              Meet the{' '}
              <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', color: '#DCCBB0' }}>Maestro</em>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="max-w-xs hidden lg:block" style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.1rem', lineHeight: 1.6, color: 'rgba(220,203,176,0.4)', textAlign: 'right',
          }}>
            Three decades of mastery. An unwavering commitment to culinary truth.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          {/* Image — 5 cols */}
          <div className="lg:col-span-5 relative">
            <motion.div style={{ y: imgY }}>
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }} className="relative overflow-hidden img-zoom-container">
                <img src={CHEF_IMG} alt="Chef Laurent Moreau" className="w-full object-cover" style={{ height: '750px', objectPosition: 'top center' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(42,33,28,0.9) 0%, rgba(42,33,28,0.1) 50%, transparent)' }} />

                {/* Name overlay */}
                <div className="absolute bottom-10 left-10 right-10">
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem', fontWeight: 300, color: '#F8F6F1' }}>Laurent Moreau</div>
                  <div className="mt-1" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B67C52' }}>Executive Chef & Founder</div>
                  <div className="flex gap-1 mt-3">
                    {[1, 2, 3].map(s => <svg key={s} viewBox="0 0 12 12" className="w-3.5 h-3.5" fill="#B67C52"><path d="M6 0l1.5 3.5 3.5.5-2.5 2.5.5 3.5-3-1.5L3 10l.5-3.5L1 4l3.5-.5z" /></svg>)}
                    <span className="ml-1" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', color: 'rgba(220,203,176,0.5)', letterSpacing: '0.15em' }}>Michelin Stars</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Quote card */}
            <motion.div initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.4 }}
              className="absolute -right-4 lg:-right-10 top-20 max-w-[220px] p-7 z-10"
              style={{ background: 'rgba(248,246,241,0.03)', backdropFilter: 'blur(30px)', border: '1px solid rgba(182,124,82,0.15)' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3rem', color: 'rgba(182,124,82,0.3)', lineHeight: 0.6 }}>"</span>
              <p className="mt-1" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.5, color: 'rgba(220,203,176,0.75)' }}>
                Cooking is the art of love made tangible.
              </p>
              <div className="mt-4 h-px bg-gradient-to-r from-[#B67C52] to-transparent" />
            </motion.div>
          </div>

          {/* Content — 7 cols */}
          <div className="lg:col-span-7 lg:pl-6 space-y-12">
            {/* Philosophy */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 300, color: '#DCCBB0', marginBottom: 12 }}>Personal Philosophy</h3>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.15rem', lineHeight: 1.65, color: 'rgba(220,203,176,0.55)', marginBottom: 12 }}>
                "I learned early that food is not simply sustenance — it is memory, culture, and connection."
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, color: 'rgba(220,203,176,0.35)' }}>
                My cuisine seeks to honor the ingredient above all else. When a tomato grown in volcanic soil speaks for itself, no amount of technique can improve upon it. My role is simply to listen.
              </p>
            </motion.div>

            {/* Awards */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }}>
              <h3 className="pb-4 mb-5" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 300, color: '#DCCBB0', borderBottom: '1px solid rgba(220,203,176,0.08)' }}>Recognition & Awards</h3>
              <div className="space-y-0">
                {awards.map((a, i) => (
                  <motion.div key={a.t} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.07 }}
                    className="group flex items-start gap-6 py-4 border-b border-[#DCCBB0]/5 hover:border-[#B67C52]/15 transition-colors duration-400">
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#B67C52', flexShrink: 0, width: 48 }}>{a.yr}</span>
                    <div>
                      <div className="group-hover:text-[#DCCBB0] transition-colors duration-300" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 400, fontSize: '0.9rem', color: 'rgba(220,203,176,0.65)' }}>{a.t}</div>
                      <div className="mt-0.5" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', color: 'rgba(220,203,176,0.25)' }}>{a.o}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }}>
              <h3 className="mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 300, color: '#DCCBB0' }}>Career Journey</h3>
              <div className="relative pl-6" style={{ borderLeft: '1px solid rgba(220,203,176,0.08)' }}>
                {timeline.map((t, i) => (
                  <motion.div key={t.yr} initial={{ opacity: 0, x: -15 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 + i * 0.06 }}
                    className="relative flex items-center gap-5 py-3">
                    <div className="absolute -left-[29px] w-3 h-3 rounded-full border border-[#B67C52]/40 bg-[#2A211C]" />
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#B67C52', flexShrink: 0, width: 40 }}>{t.yr}</span>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', color: 'rgba(220,203,176,0.45)' }}>{t.ev}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
