import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const events = [
  { title: 'Weddings & Celebrations', desc: 'Create the most memorable day in our bespoke private dining rooms with a custom menu by Chef Moreau.', cap: 'Up to 120 guests', img: 'https://images.pexels.com/photos/29110852/pexels-photo-29110852.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=550', tag: 'Most Requested' },
  { title: 'Corporate Gatherings', desc: 'Impress your most valued clients with an experience that transcends the ordinary business dinner.', cap: 'Up to 60 guests', img: 'https://images.pexels.com/photos/8856579/pexels-photo-8856579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=550', tag: 'Executive' },
  { title: "Chef's Table Experience", desc: 'An intimate, immersive journey at the heart of our kitchen — with narration, interaction, and extraordinary access.', cap: '6–10 guests', img: 'https://images.pexels.com/photos/36630804/pexels-photo-36630804.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=550', tag: 'Exclusive' },
  { title: 'Private Celebrations', desc: "Birthdays, anniversaries, proposals — life's most significant moments deserve extraordinary backdrops.", cap: 'Up to 30 guests', img: 'https://images.pexels.com/photos/29110868/pexels-photo-29110868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=550', tag: 'Bespoke' },
];

const PrivateEvents: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} id="events" className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#E8E2D8' }}>
      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Private Events</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#2A211C',
          }}>
            Exclusively{' '}
            <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', background: 'linear-gradient(135deg, #B67C52, #C8956E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Yours</em>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {events.map((ev, i) => (
            <motion.div key={ev.title} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.85, delay: i * 0.1 }}
              className="group relative overflow-hidden cursor-pointer" data-cursor-text="Enquire">
              <div className="relative overflow-hidden" style={{ height: '420px' }}>
                <img src={ev.img} alt={ev.title} className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(42,33,28,0.95) 25%, rgba(42,33,28,0.3) 65%, transparent)' }} />

                {/* Tag */}
                <span className="absolute top-6 left-6 px-4 py-1.5" style={{
                  fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2A211C', background: 'rgba(220,203,176,0.9)',
                }}>{ev.tag}</span>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 400, color: '#F8F6F1', lineHeight: 1.15 }}>{ev.title}</h3>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.15em', color: '#B67C52', flexShrink: 0, marginTop: 6 }}>{ev.cap}</span>
                  </div>
                  <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(220,203,176,0.5)', maxWidth: '90%', marginBottom: 20 }}>{ev.desc}</p>
                  <div className="flex items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity duration-400" style={{
                    fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#DCCBB0',
                  }}>
                    Enquire Now
                    <span className="h-px w-6 bg-current group-hover:w-14 transition-all duration-600" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrivateEvents;
