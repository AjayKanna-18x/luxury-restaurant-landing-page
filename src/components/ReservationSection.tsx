import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const occasions = ['Anniversary', 'Birthday', 'Business Dinner', 'Proposal', 'Celebration', 'Date Night', 'Just Because'];
const seatPrefs = ['Window Seat', 'Private Booth', "Chef's View", 'Garden Terrace', 'Wine Cellar', 'Quiet Corner'];
const dietaryOpts = ['Omnivore', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Pescatarian'];
const times = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

const tables = [
  { id: 1, cx: 80, cy: 80, seats: 2, type: 'Intimate', avail: true },
  { id: 2, cx: 200, cy: 65, seats: 4, type: 'Window', avail: false },
  { id: 3, cx: 340, cy: 90, seats: 2, type: 'Garden', avail: true },
  { id: 4, cx: 460, cy: 70, seats: 6, type: 'Family', avail: true },
  { id: 5, cx: 580, cy: 85, seats: 2, type: 'Window', avail: false },
  { id: 6, cx: 100, cy: 200, seats: 4, type: 'Booth', avail: true },
  { id: 7, cx: 260, cy: 220, seats: 8, type: 'Private', avail: true },
  { id: 8, cx: 420, cy: 200, seats: 2, type: 'Intimate', avail: false },
  { id: 9, cx: 560, cy: 210, seats: 4, type: 'Booth', avail: true },
  { id: 10, cx: 340, cy: 310, seats: 10, type: "Chef's Table", avail: true },
];

const ReservationSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('');
  const [seat, setSeat] = useState('');
  const [dietary, setDietary] = useState('');
  const [selTable, setSelTable] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const next = () => setStep(s => Math.min(s + 1, 3));
  const prev = () => setStep(s => Math.max(s - 1, 1));
  const submit = (e: React.FormEvent) => { e.preventDefault(); setDone(true); };

  const inputCls = "reservation-input w-full px-5 py-4 text-sm border border-[#DCCBB0]/12 focus:border-[#B67C52]/50 outline-none transition-all duration-400 text-[#F8F6F1] placeholder-[#DCCBB0]/20";
  const inputBg = { background: 'rgba(248,246,241,0.03)', fontFamily: 'Manrope, sans-serif', borderRadius: 0 } as React.CSSProperties;
  const labelStyle = { fontFamily: 'Manrope, sans-serif', fontWeight: 500 as const, fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase' as const, color: 'rgba(220,203,176,0.5)' };
  const chipSel = (v: string, cur: string) => ({
    fontFamily: 'Manrope, sans-serif', fontSize: '11px', borderRadius: 0,
    borderColor: v === cur ? '#B67C52' : 'rgba(220,203,176,0.12)',
    background: v === cur ? 'rgba(182,124,82,0.12)' : 'transparent',
    color: v === cur ? '#B67C52' : 'rgba(220,203,176,0.7)',
  } as React.CSSProperties);

  return (
    <section ref={ref} id="reservation" className="reservation-section relative py-36 lg:py-44 overflow-hidden" style={{ background: '#2A211C' }}>
      {/* BG image */}
      <div className="absolute inset-0 reservation-bg-image" style={{
        backgroundImage: "url('https://images.pexels.com/photos/8856554/pexels-photo-8856554.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920')",
        backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.06,
      }} />
      <div className="absolute inset-0" style={{ background: 'rgba(42,33,28,0.92)' }} />
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh]" style={{ background: 'radial-gradient(ellipse, rgba(182,124,82,0.08), transparent 70%)' }} />

      <div className="relative max-w-[1500px] mx-auto px-8 lg:px-20">
        {/* Header */}
        <div className="reservation-header text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="flex items-center justify-center gap-5 mb-5">
            <span className="h-px w-12 bg-[#B67C52]" />
            <span className="reservation-small-label">Reservations</span>
            <span className="h-px w-12 bg-[#B67C52]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="reservation-title text-[#F8F6F1]">
            Reserve an<br />
            <em className="reservation-title-highlight">
              Unforgettable Evening
            </em>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="reservation-subtitle mt-5 max-w-md mx-auto">
            Every table at Épure is an invitation to slow down and savor.
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-w-xl mx-auto text-center py-16">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}
                className="w-24 h-24 mx-auto mb-10 flex items-center justify-center" style={{ border: '1.5px solid #B67C52' }}>
                <svg viewBox="0 0 32 32" className="w-9 h-9" fill="none"><path d="M6 16l8 8 12-14" stroke="#B67C52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </motion.div>
              <h3 className="text-[#F8F6F1] mb-5" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', fontWeight: 300 }}>Your Table Awaits</h3>
              <p className="mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(220,203,176,0.6)' }}>
                Thank you, {name}.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.8, color: 'rgba(220,203,176,0.4)' }}>
                A confirmation has been sent to {email}.<br />Our concierge team will be in touch within 24 hours.
              </p>
              <div className="mt-10 h-px w-28 mx-auto bg-gradient-to-r from-transparent via-[#B67C52] to-transparent" />
              <button onClick={() => { setDone(false); setStep(1); }} className="mt-6" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B67C52' }}>Make Another Reservation</button>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid lg:grid-cols-12 gap-14 items-start">

              {/* LEFT — Floor plan + info  (span 5) */}
              <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1 }} className="lg:col-span-5">
                <div className="reservation-card p-8 lg:p-10">
                  {/* Title bar */}
                  <div className="reservation-panel-header flex items-center justify-between mb-8">
                    <span className="reservation-panel-title">Floor Plan</span>
                    <div className="reservation-key flex items-center gap-5">
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#B67C52]" /><span className="reservation-key-label">Available</span></span>
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#DCCBB0]/20" /><span className="reservation-key-label">Reserved</span></span>
                    </div>
                  </div>

                  {/* SVG Floor Plan */}
                  <svg viewBox="0 0 660 380" className="w-full" style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.2))' }}>
                    {/* Room walls */}
                    <rect x="4" y="4" width="652" height="372" rx="3" fill="none" stroke="rgba(220,203,176,0.08)" strokeWidth="1.5" />
                    <rect x="16" y="16" width="628" height="348" rx="2" fill="none" stroke="rgba(220,203,176,0.04)" strokeWidth="0.5" strokeDasharray="6 4" />

                    {/* Kitchen area */}
                    <rect x="240" y="16" width="180" height="28" rx="2" fill="rgba(182,124,82,0.04)" stroke="rgba(182,124,82,0.1)" strokeWidth="0.5" />
                    <text x="330" y="34" textAnchor="middle" fill="rgba(182,124,82,0.35)" fontSize="8" fontFamily="Manrope, sans-serif" letterSpacing="3">KITCHEN</text>

                    {/* Bar area */}
                    <rect x="16" y="280" width="120" height="60" rx="2" fill="rgba(74,92,122,0.04)" stroke="rgba(74,92,122,0.1)" strokeWidth="0.5" />
                    <text x="76" y="314" textAnchor="middle" fill="rgba(74,92,122,0.3)" fontSize="8" fontFamily="Manrope, sans-serif" letterSpacing="3">BAR</text>

                    {/* Entrance */}
                    <rect x="530" y="320" width="100" height="34" rx="2" fill="rgba(182,124,82,0.03)" stroke="rgba(182,124,82,0.08)" strokeWidth="0.5" />
                    <text x="580" y="342" textAnchor="middle" fill="rgba(182,124,82,0.25)" fontSize="8" fontFamily="Manrope, sans-serif" letterSpacing="3">ENTRANCE</text>

                    {/* Garden notation */}
                    <rect x="530" y="16" width="112" height="140" rx="2" fill="rgba(90,120,80,0.03)" stroke="rgba(90,120,80,0.08)" strokeWidth="0.5" />
                    <text x="586" y="90" textAnchor="middle" fill="rgba(90,120,80,0.2)" fontSize="8" fontFamily="Manrope, sans-serif" letterSpacing="2">TERRACE</text>

                    {/* Tables */}
                    {tables.map(t => {
                      const isSel = selTable === t.id;
                      const r = t.seats >= 8 ? 22 : t.seats >= 6 ? 18 : t.seats >= 4 ? 16 : 13;
                      const shape = t.seats >= 8 ? 'rect' : 'circle';

                      return (
                        <g key={t.id} onClick={() => t.avail && setSelTable(t.id)} style={{ cursor: t.avail ? 'pointer' : 'not-allowed' }}>
                          {/* Glow ring for selected */}
                          {isSel && <circle cx={t.cx} cy={t.cy} r={r + 12} fill="rgba(182,124,82,0.06)" />}

                          {/* Chair circles around table */}
                          {Array.from({ length: Math.min(t.seats, 8) }).map((_, ci) => {
                            const angle = (ci * 360) / Math.min(t.seats, 8) - 90;
                            const chairR = r + 8;
                            const cx2 = t.cx + Math.cos(angle * Math.PI / 180) * chairR;
                            const cy2 = t.cy + Math.sin(angle * Math.PI / 180) * chairR;
                            return <circle key={ci} cx={cx2} cy={cy2} r={3} fill={t.avail ? 'rgba(182,124,82,0.12)' : 'rgba(220,203,176,0.05)'} stroke={t.avail ? 'rgba(182,124,82,0.25)' : 'rgba(220,203,176,0.08)'} strokeWidth="0.5" />;
                          })}

                          {/* Table shape */}
                          {shape === 'rect' ? (
                            <rect x={t.cx - r * 1.3} y={t.cy - r} width={r * 2.6} height={r * 2} rx={3}
                              fill={isSel ? 'rgba(182,124,82,0.2)' : t.avail ? 'rgba(182,124,82,0.06)' : 'rgba(220,203,176,0.03)'}
                              stroke={isSel ? '#B67C52' : t.avail ? 'rgba(182,124,82,0.3)' : 'rgba(220,203,176,0.08)'}
                              strokeWidth={isSel ? 1.5 : 0.8} />
                          ) : (
                            <circle cx={t.cx} cy={t.cy} r={r}
                              fill={isSel ? 'rgba(182,124,82,0.2)' : t.avail ? 'rgba(182,124,82,0.06)' : 'rgba(220,203,176,0.03)'}
                              stroke={isSel ? '#B67C52' : t.avail ? 'rgba(182,124,82,0.3)' : 'rgba(220,203,176,0.08)'}
                              strokeWidth={isSel ? 1.5 : 0.8} />
                          )}

                          {/* Table label */}
                          <text x={t.cx} y={t.cy + 1} textAnchor="middle" dominantBaseline="central"
                            fontSize="8" fontFamily="Manrope, sans-serif" fontWeight="500" letterSpacing="0.5"
                            fill={isSel ? '#F8F6F1' : t.avail ? '#B67C52' : 'rgba(220,203,176,0.2)'}>{t.seats}</text>

                          {/* Type label below */}
                          <text x={t.cx} y={t.cy + r + 16} textAnchor="middle" fontSize="6"
                            fontFamily="Manrope, sans-serif" letterSpacing="0.5"
                            fill={isSel ? 'rgba(182,124,82,0.8)' : 'rgba(220,203,176,0.15)'}>{t.type}</text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Selected table detail */}
                  <AnimatePresence>
                    {selTable && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 p-4" style={{ background: 'rgba(182,124,82,0.06)', border: '1px solid rgba(182,124,82,0.15)' }}>
                        <div className="flex items-center justify-between">
                          <div>
                            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#DCCBB0' }}>
                              {tables.find(t => t.id === selTable)?.type} — {tables.find(t => t.id === selTable)?.seats} seats
                            </span>
                          </div>
                          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.2em', color: '#B67C52', textTransform: 'uppercase' }}>Selected ✓</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Info cards */}
                <div className="reservation-info-grid grid grid-cols-2 gap-4 mt-5">
                  {[
                    { title: 'Hours', body: 'Tue–Sun\n18:00 – 22:30' },
                    { title: 'Dress Code', body: 'Smart Casual\nto Black Tie' },
                  ].map(c => (
                    <div key={c.title} className="reservation-info-card p-5">
                      <div className="reservation-info-title">{c.title}</div>
                      <div className="reservation-info-body">{c.body}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* RIGHT — Booking form (span 7) */}
              <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.1 }} className="lg:col-span-7">

                {/* Step bar */}
                <div className="reservation-stepper flex items-center gap-0 mb-12">
                  {[1, 2, 3].map(s => (
                    <React.Fragment key={s}>
                      <button onClick={() => s < step && setStep(s)} className="step-item flex items-center gap-3">
                        <span className={step >= s ? 'step-circle active' : 'step-circle'}>
                          {step > s ? '✓' : s}
                        </span>
                        <span className={step === s ? 'step-label active' : 'step-label'}>{s === 1 ? 'Details' : s === 2 ? 'Preferences' : 'Contact'}</span>
                      </button>
                      {s < 3 && <span className={step > s ? 'step-line active' : 'step-line'} />}
                    </React.Fragment>
                  ))}
                </div>

                <form onSubmit={submit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, color: '#F8F6F1' }}>When would you like to visit?</h3>

                        <div><label className="block mb-3" style={labelStyle}>Date</label>
                          <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} required className={inputCls} style={{ ...inputBg, colorScheme: 'dark' }} /></div>

                        <div><label className="block mb-3" style={labelStyle}>Preferred Time</label>
                          <div className="grid grid-cols-4 gap-2.5">
                            {times.map(t => <button key={t} type="button" onClick={() => setTime(t)} className="py-3 border transition-all duration-300" style={chipSel(t, time)}>{t}</button>)}
                          </div>
                        </div>

                        <div><label className="block mb-3" style={labelStyle}>Guests</label>
                          <div className="flex items-center gap-6">
                            <button type="button" onClick={() => setGuests(g => Math.max(g - 1, 1))} className="w-12 h-12 border border-[#DCCBB0]/10 text-[#DCCBB0] hover:border-[#B67C52] hover:text-[#B67C52] transition-colors text-xl flex items-center justify-center">−</button>
                            <div className="flex-1 text-center">
                              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3rem', fontWeight: 300, color: '#F8F6F1', lineHeight: 1 }}>{guests}</span>
                              <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '9px', letterSpacing: '0.15em', color: 'rgba(220,203,176,0.3)', marginTop: 4 }}>{guests === 1 ? 'Guest' : 'Guests'}</div>
                            </div>
                            <button type="button" onClick={() => setGuests(g => Math.min(g + 1, 20))} className="w-12 h-12 border border-[#DCCBB0]/10 text-[#DCCBB0] hover:border-[#B67C52] hover:text-[#B67C52] transition-colors text-xl flex items-center justify-center">+</button>
                          </div>
                        </div>

                        <button type="button" onClick={next} disabled={!date || !time}
                          className="reservation-cta w-full py-5 text-[#F8F6F1] disabled:opacity-30 transition-opacity duration-300">
                          Continue →
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, color: '#F8F6F1' }}>Personalize your experience</h3>

                        <div><label className="block mb-3" style={labelStyle}>Occasion</label>
                          <div className="flex flex-wrap gap-2.5">
                            {occasions.map(o => <button key={o} type="button" onClick={() => setOccasion(o)} className="px-4 py-2.5 border transition-all duration-300" style={chipSel(o, occasion)}>{o}</button>)}
                          </div>
                        </div>

                        <div><label className="block mb-3" style={labelStyle}>Seating Preference</label>
                          <div className="grid grid-cols-2 gap-2.5">
                            {seatPrefs.map(s => <button key={s} type="button" onClick={() => setSeat(s)} className="py-3 px-4 text-left border transition-all duration-300" style={chipSel(s, seat)}>{s}</button>)}
                          </div>
                        </div>

                        <div><label className="block mb-3" style={labelStyle}>Dietary Philosophy</label>
                          <div className="flex flex-wrap gap-2.5">
                            {dietaryOpts.map(d => <button key={d} type="button" onClick={() => setDietary(d)} className="px-4 py-2.5 border transition-all duration-300" style={chipSel(d, dietary)}>{d}</button>)}
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <button type="button" onClick={prev} className="reservation-secondary-btn px-8 py-4">← Back</button>
                          <button type="button" onClick={next} className="reservation-cta flex-1 py-4">Continue →</button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-7">
                        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 300, color: '#F8F6F1' }}>Almost there — your details</h3>

                        {/* Booking summary */}
                        <div className="p-5 flex flex-wrap gap-x-8 gap-y-3" style={{ background: 'rgba(182,124,82,0.05)', border: '1px solid rgba(182,124,82,0.12)' }}>
                          {[{ l: 'Date', v: date }, { l: 'Time', v: time }, { l: 'Guests', v: `${guests}` }, { l: 'Occasion', v: occasion || '—' }].map(i => (
                            <div key={i.l}>
                              <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '8px', letterSpacing: '0.2em', color: 'rgba(220,203,176,0.3)', textTransform: 'uppercase', marginBottom: 2 }}>{i.l}</div>
                              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', color: '#DCCBB0' }}>{i.v}</div>
                            </div>
                          ))}
                        </div>

                        <div><label className="block mb-2" style={labelStyle}>Full Name *</label><input type="text" value={name} onChange={e => setName(e.target.value)} required className={inputCls} style={inputBg} /></div>
                        <div><label className="block mb-2" style={labelStyle}>Email *</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required className={inputCls} style={inputBg} /></div>
                        <div><label className="block mb-2" style={labelStyle}>Phone</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inputCls} style={inputBg} /></div>
                        <div><label className="block mb-2" style={labelStyle}>Special Requests</label><textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Allergies, celebrations, anything we should know..." className={inputCls + ' resize-none'} style={inputBg} /></div>

                        <div className="flex gap-4">
                          <button type="button" onClick={prev} className="reservation-secondary-btn px-8 py-4">← Back</button>
                          <button type="submit" className="reservation-cta flex-1 py-5">Confirm Reservation</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ReservationSection;
