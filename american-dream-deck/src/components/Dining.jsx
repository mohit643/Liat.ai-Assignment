import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const venues = [
  { name: 'The Grand Food Hall', type: 'Artisan Market', capacity: '600 seats', desc: 'Curated artisan food vendors, live cooking stations, and locally sourced ingredients', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80' },
  { name: 'Waterfront Dining', type: 'Full Service', capacity: '400 seats', desc: 'Indoor waterfront restaurants with unrivaled atmosphere and destination chefs', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80' },
  { name: 'Celebrity Chef Row', type: 'Fine Dining', capacity: '250 seats', desc: 'Flagship concepts from Michelin-starred and celebrity chefs — exclusive to this property', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80' },
  { name: 'Night Market', type: 'Fast Casual', capacity: '1,200 seats', desc: 'Global street food, craft beverages, and an electrifying atmosphere after dark', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80' },
];

const stats = [
  { value: '100+', label: 'Dining venues' },
  { value: '2,500+', label: 'Seats indoors' },
  { value: '$180M', label: 'Annual F&B spend' },
  { value: '4.2★', label: 'Average rating' },
];

export default function Dining() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="dining" className="section-full py-32" style={{ background: 'rgba(0,0,0,0.3)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">Dining & Lifestyle</p>
          <div className="divider-gold" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '4rem' }}>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15 }}>
              Food is the <span className="gold-text">Experience</span>,<br />Not an Afterthought
            </h2>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {stats.map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: 'var(--gold)' }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Venue cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {venues.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(201,168,76,0.15)', cursor: 'pointer', transition: 'all 0.3s' }}
              whileHover={{ y: -6, borderColor: 'rgba(201,168,76,0.4)' }}>
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={v.img} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', filter: 'brightness(0.75)' }} />
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                  <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold)', background: 'rgba(0,0,0,0.6)', padding: '3px 8px', borderRadius: 2, textTransform: 'uppercase' }}>{v.type}</span>
                </div>
              </div>
              <div style={{ padding: '1.5rem', background: 'rgba(13,13,13,0.9)' }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{v.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 10 }}>{v.capacity}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{v.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
