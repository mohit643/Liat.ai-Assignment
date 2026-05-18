import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const inquiryTypes = ['Retail Leasing', 'Sponsorship / Brand Partnership', 'Event Booking', 'General Inquiry'];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', company: '', email: '', type: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section-full py-32 relative overflow-hidden" ref={ref}>
      {/* Gold glow BG */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 800, background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="section-label">Get In Touch</p>
          <div className="divider-gold" style={{ margin: '1.5rem auto' }} />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1rem' }}>
            Let's Build Something<br /><span className="gold-text">Extraordinary Together</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, maxWidth: 500, margin: '0 auto' }}>
            Whether you're exploring leasing, partnerships, or event bookings — our commercial team is ready to build a custom opportunity for your brand.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div style={{ marginBottom: '2.5rem' }}>
              <p style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Commercial Leasing</p>
              <p style={{ fontSize: 15, fontWeight: 500 }}>Sarah Mitchell</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>VP, Retail Leasing</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>leasing@americandream.com</p>
            </div>
            <div style={{ marginBottom: '2.5rem' }}>
              <p style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Sponsorships & Partnerships</p>
              <p style={{ fontSize: 15, fontWeight: 500 }}>James Kowalski</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Head of Brand Partnerships</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>partnerships@americandream.com</p>
            </div>
            <div>
              <p style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Events & Venues</p>
              <p style={{ fontSize: 15, fontWeight: 500 }}>Rachel Torres</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Director of Event Sales</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>events@americandream.com</p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 16, background: 'rgba(201,168,76,0.05)' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Thank You</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>We'll be in touch within 24 hours.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Name</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your full name"
                      style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 6, color: 'white', fontSize: 14, outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Company</label>
                    <input required value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="Your company"
                      style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 6, color: 'white', fontSize: 14, outline: 'none' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Email</label>
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@company.com"
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 6, color: 'white', fontSize: 14, outline: 'none' }} />
                </div>
                <div>
                  <label style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Inquiry Type</label>
                  <select required value={form.type} onChange={e => setForm({...form, type: e.target.value})}
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(20,20,20,0.95)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 6, color: form.type ? 'white' : 'rgba(255,255,255,0.4)', fontSize: 14, outline: 'none', cursor: 'pointer' }}>
                    <option value="">Select inquiry type</option>
                    {inquiryTypes.map(t => <option key={t} value={t} style={{ background: '#1a1a1a' }}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Message</label>
                  <textarea required value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={4} placeholder="Tell us about your opportunity..."
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 6, color: 'white', fontSize: 14, outline: 'none', resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '16px' }}>
                  Submit Inquiry →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
