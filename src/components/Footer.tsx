import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

const links = {
  Experience: ['Tasting Menu', 'Wine Program', "Chef's Table", 'Private Dining', 'Gift Cards'],
  About: ['Our Story', 'The Team', 'Philosophy', 'Press', 'Awards'],
  Visit: ['Reservations', 'Location', 'Dress Code', 'Parking', 'Accessibility'],
};

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sub, setSub] = useState(false);

  return (
    <footer className="relative overflow-hidden" style={{ background: '#1A1A1A' }}>
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #B67C52, transparent)' }} />

      {/* Newsletter */}
      <div className="py-20 border-b border-[#DCCBB0]/6">
        <div className="max-w-[1500px] mx-auto px-8 lg:px-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 500, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#B67C52' }}>Stay Connected</span>
              <h3 className="mt-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: '#F8F6F1' }}>
                Savor Every <em style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', color: '#DCCBB0' }}>Story</em>
              </h3>
              <p className="mt-3" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(220,203,176,0.35)', maxWidth: 360 }}>
                Seasonal menus, culinary events, and exclusive invitations — delivered to your inbox.
              </p>
            </div>
            <form onSubmit={e => { e.preventDefault(); if (email) { setSub(true); setEmail(''); } }}>
              {sub ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.1rem', color: '#B67C52' }}>
                  ✓ Welcome to our inner circle.
                </motion.div>
              ) : (
                <div className="flex">
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" required
                    className="flex-1 px-6 py-5 text-sm border border-r-0 border-[#DCCBB0]/10 focus:border-[#B67C52]/40 outline-none text-[#F8F6F1] placeholder-[#DCCBB0]/15"
                    style={{ background: 'rgba(248,246,241,0.03)', fontFamily: 'Manrope, sans-serif' }} />
                  <button type="submit" className="px-8 py-5 whitespace-nowrap" style={{
                    fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#F8F6F1', background: '#B67C52',
                  }}>Subscribe</button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="py-24">
        <div className="max-w-[1500px] mx-auto px-8 lg:px-20 grid lg:grid-cols-5 gap-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-7">
              <svg viewBox="0 0 32 32" className="w-9 h-9" fill="none">
                <circle cx="16" cy="16" r="14.5" stroke="#B67C52" strokeWidth="0.5" />
                <path d="M16 5 L16 27 M10 10 Q16 8 22 10 M10 22 Q16 24 22 22" stroke="#F8F6F1" strokeWidth="0.8" strokeLinecap="round" />
                <path d="M9 16 Q12.5 13 16 16 Q19.5 19 23 16" stroke="#B67C52" strokeWidth="0.8" strokeLinecap="round" fill="none" />
                <circle cx="16" cy="16" r="1.5" fill="#B67C52" />
              </svg>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontWeight: 300, letterSpacing: '0.3em', color: '#F8F6F1' }}>ÉPURE</span>
            </div>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.85, color: 'rgba(220,203,176,0.3)', maxWidth: 320, marginBottom: 28 }}>
              A destination where extraordinary cuisine, timeless design, and unforgettable moments come together. Est. 2000, New York City.
            </p>
            <div className="flex gap-3">
              {[<FiInstagram size={16} />, <FiFacebook size={16} />, <FiTwitter size={16} />, <FiYoutube size={16} />].map((ic, i) => (
                <a key={i} href="#" className="w-10 h-10 flex items-center justify-center border border-[#DCCBB0]/10 text-[#DCCBB0]/30 hover:border-[#B67C52]/40 hover:text-[#B67C52] transition-all duration-400">{ic}</a>
              ))}
            </div>
            <div className="flex gap-3 mt-7">
              {['Michelin ★★★', 'Forbes 5★'].map(b => (
                <span key={b} className="px-3 py-1" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '8px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(220,203,176,0.2)', border: '1px solid rgba(220,203,176,0.06)' }}>{b}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="mb-6" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(220,203,176,0.4)' }}>{cat}</h4>
              <ul className="space-y-3.5">
                {items.map(l => (
                  <li key={l}><a href="#" className="group flex items-center gap-2.5" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', color: 'rgba(220,203,176,0.25)', transition: 'color 0.3s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(220,203,176,0.7)')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(220,203,176,0.25)')}>
                    <span className="w-0 h-px bg-[#B67C52] group-hover:w-3 transition-all duration-300" />
                    {l}
                  </a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#DCCBB0]/5 py-8">
        <div className="max-w-[1500px] mx-auto px-8 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(220,203,176,0.15)' }}>
            © 2025 Épure Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(i => (
              <a key={i} href="#" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(220,203,176,0.12)', transition: 'color 0.3s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(220,203,176,0.4)')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(220,203,176,0.12)')}>{i}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
