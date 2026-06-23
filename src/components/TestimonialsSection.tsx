import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  { name: 'Isabella Fontaine', role: 'Art Director', title: 'A Transcendent Evening', review: 'From the moment we arrived, every detail was considered — the lighting, the pace, the way the sommelier described each wine as if reciting poetry. The tasting menu was a revelation. I left feeling as though I had experienced something rare and truly irreplaceable.', img: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160', occ: 'Anniversary Dinner' },
  { name: 'Marcus Chen', role: 'CEO, Meridian Group', title: 'Simply Unparalleled', review: "I have dined at many of the world's finest — from Noma to Osteria Francescana. Épure stands among the very best. What sets it apart is not just the cooking, which is extraordinary, but the feeling that you are the only guests in the world that evening.", img: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160', occ: 'Corporate Dinner' },
  { name: 'Sophia Laurent', role: 'Travel Editor, Condé Nast', title: 'The Restaurant of Our Times', review: "The scallop carpaccio alone was worth the journey — a perfectly balanced meditation on the sea. The service was invisible in the most luxurious sense: everything appeared exactly when needed, without a moment's interruption.", img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160', occ: 'Press Dinner' },
  { name: 'Alejandro Vega', role: 'Architect', title: 'Architecture on a Plate', review: "Each dish is architecturally composed — every element purposeful, every texture considered. The dining room itself is a masterwork of restraint and beauty. This is a place I return to whenever I need to be reminded that perfection is possible.", img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160', occ: 'Birthday Celebration' },
];

const TestimonialsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#F8F6F1' }}>
      {/* Huge background quote mark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none" style={{
        fontFamily: 'Playfair Display, serif', fontSize: '30vw', lineHeight: 0.8, color: 'rgba(232,226,216,0.5)', fontStyle: 'italic',
      }}>"</div>

      <div className="relative max-w-[1200px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Guest Stories</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', fontWeight: 300, color: '#2A211C',
          }}>
            Voices of Our{' '}
            <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>Guests</em>
          </motion.h2>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          <Swiper modules={[Pagination, Autoplay]} spaceBetween={40} slidesPerView={1}
            pagination={{ clickable: true, el: '.testimonial-pagination' }}
            autoplay={{ delay: 7000, disableOnInteraction: false }} loop>
            {testimonials.map(t => (
              <SwiperSlide key={t.name}>
                <div className="grid md:grid-cols-4 gap-10 lg:gap-14 items-start pb-8">
                  {/* Guest */}
                  <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="w-24 h-24 overflow-hidden" style={{ borderRadius: '1px' }}>
                      <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex gap-0.5 mt-1">
                      {[1,2,3,4,5].map(s => <svg key={s} viewBox="0 0 12 12" className="w-3 h-3" fill="#B67C52"><path d="M6 0l1.5 3.5 3.5.5-2.5 2.5.5 3.5-3-1.5L3 10l.5-3.5L1 4l3.5-.5z" /></svg>)}
                    </div>
                    <div className="text-center md:text-left">
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', fontWeight: 500, color: '#2A211C' }}>{t.name}</div>
                      <div className="mt-0.5" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B67C52' }}>{t.role}</div>
                      <div className="mt-2 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#B67C52]/30" />
                        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', color: 'rgba(42,33,28,0.35)' }}>{t.occ}</span>
                      </div>
                    </div>
                  </div>

                  {/* Review */}
                  <div className="md:col-span-3">
                    <h3 style={{
                      fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 400, color: '#2A211C', lineHeight: 1.2, marginBottom: 20,
                    }}>"{t.title}"</h3>
                    <p style={{
                      fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.92rem', lineHeight: 2, color: 'rgba(42,33,28,0.5)',
                    }}>{t.review}</p>
                    <div className="mt-10 h-px bg-[#E8E2D8]" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonial-pagination flex justify-center gap-2 mt-12" />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
