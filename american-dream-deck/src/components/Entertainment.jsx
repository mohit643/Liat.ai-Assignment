import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const attractions = [
  { name: 'Nickelodeon Universe', category: 'Theme Park', size: '8 acres', desc: 'North America\'s largest indoor theme park with 35+ rides and attractions', emoji: '🎢', highlight: true },
  { name: 'DreamWorks Water Park', category: 'Water Park', size: '532,000 sq ft', desc: 'The largest indoor water park in North America with 40+ slides', emoji: '🌊', highlight: false },
  { name: 'Big SNOW', category: 'Ski & Snow', size: '180,000 sq ft', desc: 'America\'s first and only year-round indoor ski and snowboard area', emoji: '⛷️', highlight: false },
  { name: 'SEA LIFE Aquarium', category: 'Aquarium', size: '36,000 sq ft', desc: '10,000+ sea creatures in a world-class walk-through ocean experience', emoji: '🐠', highlight: false },
  { name: 'Legoland Discovery', category: 'Family', size: '30,000 sq ft', desc: 'Immersive LEGO experience with 4D cinema, rides, and themed zones', emoji: '🧱', highlight: false },
  { name: 'Mini Golf & Bowling', category: 'Recreation', size: 'Multiple venues', desc: 'Altitude Golf — 9-hole mini golf with stunning views + 32-lane bowling center', emoji: '⛳', highlight: false },
];

export default function Entertainment() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="entertainment" className="section-full py-32 relative overflow-hidden" ref={ref}>
      {/* BG image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.15)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,13,0.5), rgba(13,13,13,0.9))' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">Attractions & Entertainment</p>
          <div className="divider-gold" />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1rem' }}>
            The World's Greatest<br /><span className="gold-text">Indoor Destination</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 580, lineHeight: 1.8, marginBottom: '4rem' }}>
            No other property in North America offers this density of world-class entertainment. This is why 40 million people come — and why your brand needs to be here.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {attractions.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                border: `1px solid ${a.highlight ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.15)'}`,
                borderRadius: 12, padding: '2rem',
                background: a.highlight ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.03)',
                position: 'relative', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s'
              }}
              whileHover={{ y: -4, borderColor: 'rgba(201,168,76,0.5)' }}>
              {a.highlight && (
                <div style={{ position: 'absolute', top: 0, right: 0 }}>
                  <div style={{ background: 'var(--gold)', color: '#0D0D0D', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', padding: '4px 12px', textTransform: 'uppercase' }}>ANCHOR</div>
                </div>
              )}
              <div style={{ fontSize: 36, marginBottom: 12 }}>{a.emoji}</div>
              <div style={{ fontSize: 10, letterSpacing: '0.25em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>{a.category}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 600, marginBottom: 6 }}>{a.name}</div>
              <div style={{ fontSize: 12, color: 'rgba(201,168,76,0.7)', marginBottom: 10 }}>{a.size}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>{a.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.6 }}
          style={{ marginTop: '4rem', padding: '2rem 2.5rem', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 12, background: 'rgba(201,168,76,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Activate Your Brand Inside the Experience</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>Sponsorship and co-branding opportunities across all entertainment venues</div>
          </div>
          <button className="btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Explore Sponsorships</button>
        </motion.div>
      </div>
    </section>
  );
}
