import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const DISHES = [
  { id: 1, name: 'Hokkaido Scallop Carpaccio', desc: 'Hand-dived scallops · yuzu kosho · black truffle · champagne foam', price: '$68', tag: "Chef's Selection", img: 'https://images.pexels.com/photos/8112891/pexels-photo-8112891.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: true },
  { id: 2, name: 'Wagyu A5 Tasting', desc: 'Japanese A5 Wagyu · winter truffle shavings · aged balsamic · root vegetables', price: '$145', tag: 'Premium', img: 'https://images.pexels.com/photos/35546716/pexels-photo-35546716.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: true },
  { id: 3, name: 'Lobster Bisque Perfection', desc: 'Blue lobster · saffron bisque · Brittany butter · cognac · herbs de Provence', price: '$89', tag: 'Seasonal', img: 'https://images.pexels.com/photos/22994309/pexels-photo-22994309.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: false },
  { id: 4, name: 'Garden Harvest Meditation', desc: 'Heirloom vegetables · ancient grains · almond cream · edible flowers · herb oil', price: '$52', tag: 'Vegan', img: 'https://images.pexels.com/photos/27612507/pexels-photo-27612507.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: false },
  { id: 5, name: 'Valrhona Chocolate Sphere', desc: 'Warm caramel · single-origin chocolate · tonka bean ice cream · spun sugar', price: '$38', tag: 'Dessert', img: 'https://images.pexels.com/photos/34520959/pexels-photo-34520959.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: false },
  { id: 6, name: 'Sea Bass en Papillote', desc: 'Mediterranean sea bass · fennel pollen · preserved lemon · olive oil · cherry tomato', price: '$78', tag: 'Classic', img: 'https://images.pexels.com/photos/7243881/pexels-photo-7243881.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600', sig: false },
];

const MenuSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [hovId, setHovId] = useState<number | null>(null);

  return (
    <section ref={ref} id="menu" className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#F8F6F1' }}>
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.012]" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, #2A211C 1px, transparent 0)',
        backgroundSize: '52px 52px',
      }} />

      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-20">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center gap-4 mb-5">
              <span className="h-px w-12 bg-[#B67C52]" />
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Signature Creations</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#2A211C', lineHeight: 1.05,
            }}>
              Dishes That{' '}
              <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', background: 'linear-gradient(135deg, #B67C52, #C8956E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Define Us
              </em>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="max-w-xs hidden lg:block" style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.1rem', lineHeight: 1.6, color: 'rgba(42,33,28,0.45)', textAlign: 'right',
          }}>
            Each creation represents a seasonal, ingredient-driven meditation on culinary possibility.
          </motion.p>
        </div>

        {/* Dishes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DISHES.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
              data-cursor-text="View"
              onMouseEnter={() => setHovId(d.id)}
              onMouseLeave={() => setHovId(null)}
            >
              {/* Image */}
              <div className="relative overflow-hidden mb-6" style={{ aspectRatio: '5/6' }}>
                <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]" />

                <div className="absolute inset-0 transition-opacity duration-600" style={{
                  background: 'linear-gradient(to top, rgba(42,33,28,0.75) 0%, rgba(42,33,28,0.1) 50%, transparent)',
                  opacity: hovId === d.id ? 1 : 0.25,
                }} />

                {/* Tag */}
                <span className="absolute top-5 left-5 px-3 py-1.5" style={{
                  fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: '#F8F6F1', background: 'rgba(42,33,28,0.65)', backdropFilter: 'blur(10px)',
                }}>{d.tag}</span>

                {/* Price */}
                <span className="absolute bottom-6 right-6" style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 300, color: '#F8F6F1',
                }}>{d.price}</span>

                {/* Signature star */}
                {d.sig && (
                  <span className="absolute top-5 right-5">
                    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="#DCCBB0">
                      <path d="M8 0l2.09 5.26L16 6.18l-4 3.9.94 5.5L8 12.93 3.06 15.58l.94-5.5-4-3.9 5.91-.92z" />
                    </svg>
                  </span>
                )}

                {/* Animated inner border */}
                <div className="absolute inset-3 border border-[#DCCBB0]/0 group-hover:border-[#DCCBB0]/25 transition-all duration-600 group-hover:inset-4" />
              </div>

              {/* Content */}
              <div className="px-1">
                <h3 className="group-hover:text-[#B67C52] transition-colors duration-400" style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 500, color: '#2A211C', lineHeight: 1.2,
                }}>{d.name}</h3>
                <p className="mt-2.5" style={{
                  fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.82rem', lineHeight: 1.7, color: 'rgba(42,33,28,0.4)',
                }}>{d.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="h-px flex-1 bg-[#E8E2D8] group-hover:bg-[#B67C52]/25 transition-colors duration-600" />
                  <span className="ml-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{
                    fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B67C52',
                  }}>
                    Explore
                    <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1" /></svg>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full menu CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }} className="mt-20 text-center">
          <a href="#reservation" data-cursor-text="View" className="inline-flex items-center gap-5 px-14 py-6 border border-[#2A211C]/15 hover:border-[#B67C52]/40 transition-all duration-500 group">
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#2A211C' }} className="group-hover:text-[#B67C52] transition-colors duration-400">View Full Tasting Menu</span>
            <span className="w-6 h-px bg-[#2A211C]/30 group-hover:w-12 group-hover:bg-[#B67C52] transition-all duration-500" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
