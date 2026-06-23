import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMapPin, FiClock, FiPhone, FiMail, FiInstagram } from 'react-icons/fi';

const hours = [
  { d: 'Monday', h: 'Closed', off: true },
  { d: 'Tuesday – Thursday', h: '18:00 – 22:00', off: false },
  { d: 'Friday – Saturday', h: '18:00 – 22:30', off: false },
  { d: 'Sunday', h: '17:00 – 21:00', off: false },
];

const LocationSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} id="location" className="relative py-36 lg:py-44 overflow-hidden" style={{ background: '#F8F6F1' }}>
      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', color: '#B67C52', textTransform: 'uppercase' }}>Find Us</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 300, color: '#2A211C',
          }}>
            A Destination{' '}
            <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>in Itself</em>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Map */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }} className="lg:col-span-2">
            <div className="relative overflow-hidden" style={{ height: '460px', background: '#EDE9E1', border: '1px solid #E8E2D8' }}>
              <svg viewBox="0 0 800 440" className="w-full h-full" style={{ opacity: 0.65 }}>
                {/* Grid */}
                {[...Array(11)].map((_, i) => <line key={`h${i}`} x1="0" y1={i * 44} x2="800" y2={i * 44} stroke="#DCCBB0" strokeWidth="0.4" />)}
                {[...Array(16)].map((_, i) => <line key={`v${i}`} x1={i * 53} y1="0" x2={i * 53} y2="440" stroke="#DCCBB0" strokeWidth="0.4" />)}
                {/* Blocks */}
                <rect x="54" y="88" width="100" height="80" fill="#D8CFC3" rx="2" />
                <rect x="165" y="44" width="80" height="130" fill="#D8CFC3" rx="2" />
                <rect x="260" y="88" width="95" height="95" fill="#D8CFC3" rx="2" />
                <rect x="400" y="50" width="120" height="90" fill="#D8CFC3" rx="2" />
                <rect x="54" y="230" width="150" height="100" fill="#D8CFC3" rx="2" />
                <rect x="260" y="210" width="95" height="120" fill="#D8CFC3" rx="2" />
                <rect x="430" y="190" width="85" height="130" fill="#D8CFC3" rx="2" />
                <rect x="550" y="90" width="130" height="105" fill="#D8CFC3" rx="2" />
                <rect x="570" y="240" width="100" height="85" fill="#D8CFC3" rx="2" />
                <rect x="100" y="360" width="140" height="60" fill="#D8CFC3" rx="2" />
                <rect x="360" y="350" width="120" height="70" fill="#D8CFC3" rx="2" />
                {/* Park */}
                <ellipse cx="690" cy="310" rx="85" ry="65" fill="#C8D5C0" opacity="0.5" />
                <text x="660" y="315" fontSize="9" fill="#8A9E8A" fontFamily="Manrope, sans-serif">Central Park</text>
                {/* Restaurant pin */}
                <circle cx="370" cy="210" r="28" fill="rgba(182,124,82,0.15)" />
                <circle cx="370" cy="210" r="10" fill="#B67C52" />
                <circle cx="370" cy="210" r="4" fill="#F8F6F1" />
                <text x="385" y="207" fontSize="9" fill="#2A211C" fontFamily="Cormorant Garamond, serif" fontWeight="600">Épure</text>
              </svg>

              {/* Info overlay */}
              <div className="absolute bottom-6 left-6 px-5 py-4" style={{ background: 'rgba(248,246,241,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(182,124,82,0.15)' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: '#2A211C', marginBottom: 4 }}>Épure Restaurant</div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', color: 'rgba(42,33,28,0.45)' }}>48 West 72nd Street, New York, NY 10023</div>
              </div>

              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="absolute bottom-6 right-6 px-5 py-3 flex items-center gap-2 hover:opacity-80 transition-opacity"
                style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#F8F6F1', background: '#B67C52' }}>
                <FiMapPin size={11} /> Get Directions
              </a>
            </div>
          </motion.div>

          {/* Info */}
          <div className="space-y-5">
            {/* Hours */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1 }}
              className="p-7" style={{ background: 'rgba(232,226,216,0.3)', border: '1px solid #E8E2D8' }}>
              <div className="flex items-center gap-3 mb-5">
                <FiClock size={15} className="text-[#B67C52]" />
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', color: '#2A211C' }}>Opening Hours</span>
              </div>
              {hours.map(h => (
                <div key={h.d} className="flex justify-between py-2.5 border-b border-[#E8E2D8] last:border-0">
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.82rem', color: 'rgba(42,33,28,0.45)' }}>{h.d}</span>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.82rem', fontWeight: h.off ? 300 : 500, color: h.off ? 'rgba(182,124,82,0.45)' : '#2A211C' }}>{h.h}</span>
                </div>
              ))}
            </motion.div>

            {/* Contact */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}
              className="p-7 space-y-4" style={{ background: 'rgba(232,226,216,0.3)', border: '1px solid #E8E2D8' }}>
              {[
                { icon: <FiPhone size={13} />, text: '+1 (212) 555-0182' },
                { icon: <FiMail size={13} />, text: 'reservations@epure.com' },
                { icon: <FiInstagram size={13} />, text: '@epurenewyork' },
                { icon: <FiMapPin size={13} />, text: '48 West 72nd St, New York' },
              ].map(c => (
                <div key={c.text} className="flex items-center gap-3">
                  <span className="text-[#B67C52]">{c.icon}</span>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.85rem', color: 'rgba(42,33,28,0.55)' }}>{c.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Nearby + Parking */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}
              className="p-7" style={{ background: 'rgba(232,226,216,0.3)', border: '1px solid #E8E2D8' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#2A211C', marginBottom: 12 }}>Nearby</div>
              {[
                { n: 'Central Park', d: '0.3 mi', e: '🌿' },
                { n: 'The Met Museum', d: '0.5 mi', e: '🎨' },
                { n: 'Hotel District', d: '0.1 mi', e: '🏨' },
              ].map(p => (
                <div key={p.n} className="flex items-center justify-between py-1.5">
                  <span className="flex items-center gap-2"><span>{p.e}</span><span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.82rem', color: 'rgba(42,33,28,0.5)' }}>{p.n}</span></span>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.78rem', color: '#B67C52' }}>{p.d}</span>
                </div>
              ))}
              <div className="mt-4 pt-4 border-t border-[#E8E2D8]">
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.78rem', lineHeight: 1.6, color: 'rgba(42,33,28,0.35)' }}>🚗 Complimentary valet parking available every evening.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
