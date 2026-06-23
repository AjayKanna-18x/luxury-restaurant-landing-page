import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const STORY_IMG = '/images/hero-ambient.jpg';
const STORY_IMG2 = '/images/dish-hero.jpg';

const pillars = [
  { title: 'Seasonal Ingredients', desc: 'Every plate begins at the source — hand-selected from local farms and artisan producers at the peak of their season.' },
  { title: 'Culinary Craftsmanship', desc: 'Techniques passed through generations of grand masters, reimagined with modern precision and creative daring.' },
  { title: 'Sensory Experience', desc: 'We compose meals as one composes music — with rhythm, contrast, and deep emotional resonance.' },
  { title: 'Hospitality Excellence', desc: 'Every guest is treated not as a customer, but as a cherished member of the Épure family.' },
];

const StorySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const img2Y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section ref={sectionRef} className="relative py-36 lg:py-48 overflow-hidden" id="story" style={{ background: '#F8F6F1' }}>

      {/* Huge watermark */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 select-none pointer-events-none" style={{
        fontFamily: 'Cormorant Garamond, serif', fontWeight: 300,
        fontSize: '22vw', lineHeight: 0.85, color: 'rgba(232,226,216,0.45)',
      }}>Épure</div>

      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10 items-start">

          {/* Images — col span 5 */}
          <div className="relative lg:col-span-5 order-2 lg:order-1">
            <motion.div style={{ y: imgY }} className="relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -50, scale: 0.96 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden img-zoom-container"
              >
                <img src={STORY_IMG} alt="Interior" className="w-full object-cover" style={{ height: '640px' }} />
              </motion.div>
            </motion.div>

            {/* Overlay small image */}
            <motion.div style={{ y: img2Y }} className="absolute -bottom-20 -right-6 lg:-right-16 z-20 w-[45%] img-zoom-container">
              <motion.div
                initial={{ opacity: 0, x: 50, y: 40 }}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden shadow-2xl"
                style={{ border: '5px solid #F8F6F1' }}
              >
                <img src={STORY_IMG2} alt="Dish" className="w-full object-cover" style={{ height: '280px' }} />
              </motion.div>
            </motion.div>

            {/* Year accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -top-10 -left-6 lg:-left-12 z-20 w-32 h-32 flex flex-col items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #B67C52, #C8956E)' }}
            >
              <span className="text-[#F8F6F1]" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3rem', fontWeight: 300, lineHeight: 1 }}>25</span>
              <span className="text-[#F8F6F1]/60" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase' }}>Years</span>
            </motion.div>
          </div>

          {/* Content — col span 7 */}
          <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-8 space-y-10">

            {/* Tag */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#B67C52]" />
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>
                Our Philosophy
              </span>
            </motion.div>

            {/* Big heading */}
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2.8rem, 5vw, 4.8rem)',
                fontWeight: 300, lineHeight: 1.05, color: '#2A211C',
              }}
            >
              Where Every Dish{' '}
              <em style={{
                fontStyle: 'italic', fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(135deg, #B67C52, #C8956E)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Tells a Story</em>
            </motion.h2>

            {/* Body */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="max-w-xl space-y-5"
            >
              <p style={{
                fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                fontSize: '1.35rem', lineHeight: 1.65, color: '#2A211C', fontWeight: 400,
              }}>
                At Épure, we believe dining is one of life's highest arts.
              </p>
              <p style={{
                fontFamily: 'Manrope, sans-serif', fontWeight: 300,
                fontSize: '0.95rem', lineHeight: 1.85, color: 'rgba(42,33,28,0.55)',
              }}>
                Our approach fuses classical technique with contemporary imagination — a conversation 
                between heritage and innovation. Every plate is a meditation on flavor, texture, 
                and beauty, crafted to evoke emotion and awaken the senses.
              </p>
            </motion.div>

            {/* Pillars */}
            <div className="space-y-0 pt-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.35 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex gap-6 items-start py-6 border-b border-[#E8E2D8] last:border-0 cursor-default"
                >
                  <div className="flex-shrink-0 mt-2 w-8 h-8 flex items-center justify-center border border-[#B67C52]/25 group-hover:border-[#B67C52] group-hover:bg-[#B67C52]/5 transition-all duration-400">
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.85rem', color: '#B67C52', fontWeight: 500 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <div className="group-hover:text-[#B67C52] transition-colors duration-400" style={{
                      fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 500, color: '#2A211C', lineHeight: 1.2,
                    }}>{p.title}</div>
                    <div className="mt-1.5" style={{
                      fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(42,33,28,0.45)',
                    }}>{p.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.7 }}>
              <a href="#reservation" className="inline-flex items-center gap-4 group" style={{
                fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#B67C52',
              }}>
                Experience It Yourself
                <span className="h-px w-10 bg-[#B67C52] group-hover:w-20 transition-all duration-600" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
