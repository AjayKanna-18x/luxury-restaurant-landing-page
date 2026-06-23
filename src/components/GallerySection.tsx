import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Cuisine', 'Interior', 'Private Dining', 'Events'];

const images = [
  { id: 1, src: 'https://images.pexels.com/photos/8856555/pexels-photo-8856555.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', cat: 'Interior', title: 'The Grand Hall', tall: true },
  { id: 2, src: 'https://images.pexels.com/photos/8112891/pexels-photo-8112891.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', cat: 'Cuisine', title: 'Scallop Carpaccio', tall: false },
  { id: 3, src: 'https://images.pexels.com/photos/36630804/pexels-photo-36630804.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=500', cat: 'Events', title: 'Kitchen Moment', tall: true },
  { id: 4, src: 'https://images.pexels.com/photos/24433378/pexels-photo-24433378.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', cat: 'Private Dining', title: 'Intimate Setting', tall: false },
  { id: 5, src: 'https://images.pexels.com/photos/35546716/pexels-photo-35546716.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', cat: 'Cuisine', title: 'Signature Creation', tall: false },
  { id: 6, src: 'https://images.pexels.com/photos/29110852/pexels-photo-29110852.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=450&w=700', cat: 'Interior', title: 'Scenic View', tall: false },
  { id: 7, src: 'https://images.pexels.com/photos/8856502/pexels-photo-8856502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500', cat: 'Interior', title: 'Candlelit Elegance', tall: true },
  { id: 8, src: 'https://images.pexels.com/photos/22994309/pexels-photo-22994309.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600', cat: 'Cuisine', title: "Ocean's Bounty", tall: false },
  { id: 9, src: 'https://images.pexels.com/photos/28703283/pexels-photo-28703283.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=400', cat: 'Events', title: 'Chef at Work', tall: false },
];

const GallerySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [cat, setCat] = useState('All');
  const [lb, setLb] = useState<typeof images[0] | null>(null);
  const filtered = cat === 'All' ? images : images.filter(i => i.cat === cat);

  return (
    <section ref={ref} id="gallery" className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#F8F6F1' }}>
      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-14">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center gap-4 mb-5">
              <span className="h-px w-12 bg-[#B67C52]" />
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Visual Stories</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#2A211C',
            }}>
              The Épure{' '}
              <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>World</em>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }} className="flex flex-wrap gap-3">
            {categories.map(c => (
              <button key={c} onClick={() => setCat(c)} className="px-5 py-2.5 border transition-all duration-400" style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                borderColor: cat === c ? '#B67C52' : '#E8E2D8', color: cat === c ? '#F8F6F1' : '#2A211C',
                background: cat === c ? '#B67C52' : 'transparent', borderRadius: 0,
              }}>{c}</button>
            ))}
          </motion.div>
        </div>

        {/* Masonry */}
        <motion.div layout className="columns-2 md:columns-3" style={{ columnGap: '20px' }}>
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div key={img.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group relative mb-5 overflow-hidden cursor-pointer" onClick={() => setLb(img)} data-cursor-text="View">
                <div className="overflow-hidden img-zoom-container">
                  <img src={img.src} alt={img.title} className="w-full object-cover" style={{ height: img.tall ? '440px' : '280px' }} loading="lazy" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(to top, rgba(42,33,28,0.85) 0%, rgba(42,33,28,0.15) 55%, transparent)' }} />
                  <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#F8F6F1' }}>{img.title}</div>
                    <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B67C52', marginTop: 2 }}>{img.cat}</div>
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'rgba(248,246,241,0.12)', backdropFilter: 'blur(10px)' }}>
                    <svg viewBox="0 0 14 14" className="w-3 h-3" fill="none"><path d="M1 13L13 1M8 1h5v5M6 13H1V8" stroke="#F8F6F1" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb && (
          <motion.div className="lightbox-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.4 }}
              className="relative max-w-4xl max-h-[90vh] mx-4" onClick={e => e.stopPropagation()}>
              <img src={lb.src} alt={lb.title} className="max-w-full max-h-[85vh] object-contain" />
              <div className="absolute bottom-5 left-5">
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', color: '#F8F6F1' }}>{lb.title}</div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B67C52' }}>{lb.cat}</div>
              </div>
              <button onClick={() => setLb(null)} className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-[#F8F6F1] hover:text-[#B67C52] transition-colors" style={{ background: 'rgba(26,26,26,0.6)', backdropFilter: 'blur(10px)' }}>
                <svg viewBox="0 0 14 14" className="w-4 h-4" fill="none"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
