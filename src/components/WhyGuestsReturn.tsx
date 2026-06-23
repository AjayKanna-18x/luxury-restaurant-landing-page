import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiStar, FiHeart, FiAward, FiUsers, FiGlobe, FiCoffee } from 'react-icons/fi';

const features = [
  { icon: <FiHeart size={22} />, title: 'Exceptional Hospitality', desc: 'Every interaction is an opportunity to create a memory. Our team anticipates needs before they arise.', stat: '98%', statLabel: 'satisfaction' },
  { icon: <FiStar size={22} />, title: 'Seasonal Menus', desc: 'Our menus transform with the seasons. No dish appears year-round — every visit is a new discovery.', stat: '4×', statLabel: 'per year' },
  { icon: <FiAward size={22} />, title: 'World-Class Chefs', desc: 'Chef Moreau leads a brigade trained at the finest institutions across France, Japan, and Scandinavia.', stat: '3', statLabel: 'Michelin ★' },
  { icon: <FiUsers size={22} />, title: 'Exclusive Experiences', desc: "From private Chef's Table evenings to immersive kitchen tours — curated experiences unavailable elsewhere.", stat: '12', statLabel: 'unique events' },
  { icon: <FiGlobe size={22} />, title: 'Curated Wine Program', desc: 'Over 2,400 references from emerging and legendary producers. Each course paired with intention and poetry.', stat: '2.4K', statLabel: 'references' },
  { icon: <FiCoffee size={22} />, title: 'Bespoke Service', desc: 'We remember your preferences, dietary requirements, and cherished occasions to make each visit uniquely yours.', stat: '∞', statLabel: 'care' },
];

const WhyGuestsReturn: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#1A1A1A' }}>
      {/* Ambient */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(182,124,82,0.25), transparent)' }} />
      <div className="absolute -top-48 right-0 w-96 h-96 rounded-full opacity-[0.04]" style={{ background: 'radial-gradient(circle, #B67C52, transparent)' }} />
      <div className="absolute -bottom-48 left-0 w-96 h-96 rounded-full opacity-[0.04]" style={{ background: 'radial-gradient(circle, #DCCBB0, transparent)' }} />

      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Why Choose Épure</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#F8F6F1', lineHeight: 1.05,
          }}>
            Why Guests{' '}
            <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', background: 'linear-gradient(135deg, #B67C52, #DCCBB0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Return
            </em>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.25 }} className="mt-5 max-w-md mx-auto" style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(220,203,176,0.4)',
          }}>The details that transform a meal into a lifelong memory.</motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-8 lg:p-10 overflow-hidden"
              style={{ background: 'rgba(248,246,241,0.02)', border: '1px solid rgba(220,203,176,0.06)', backdropFilter: 'blur(10px)' }}
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: 'linear-gradient(135deg, rgba(182,124,82,0.06), transparent)' }} />

              {/* Top row: icon + stat */}
              <div className="flex items-start justify-between mb-7 relative z-10">
                <div className="w-14 h-14 flex items-center justify-center border border-[#B67C52]/15 group-hover:border-[#B67C52]/40 transition-colors duration-500 text-[#B67C52]">
                  {f.icon}
                </div>
                <div className="text-right">
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 300, lineHeight: 1, color: '#B67C52' }}>{f.stat}</div>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '8px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(220,203,176,0.25)', marginTop: 2 }}>{f.statLabel}</div>
                </div>
              </div>

              {/* Title */}
              <h3 className="relative z-10 group-hover:text-[#F8F6F1] transition-colors duration-400" style={{
                fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 400, color: '#DCCBB0', marginBottom: 10,
              }}>{f.title}</h3>

              {/* Description */}
              <p className="relative z-10" style={{
                fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.82rem', lineHeight: 1.8, color: 'rgba(220,203,176,0.4)',
              }}>{f.desc}</p>

              {/* Bottom corner */}
              <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-600">
                <div className="absolute bottom-0 right-0 w-px h-16 bg-[#B67C52]/20" />
                <div className="absolute bottom-0 right-0 w-16 h-px bg-[#B67C52]/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyGuestsReturn;
