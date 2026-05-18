import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const categories = [
  { name: 'Luxury Flagships', count: '45+', desc: 'Hermès, Louis Vuitton, Dior, Burberry, and 40+ more in a dedicated luxury corridor', color: '#C9A84C' },
  { name: 'Fashion & Lifestyle', count: '120+', desc: 'From Zara to Gucci — the full spectrum of fashion in one destination', color: '#9B8A6E' },
  { name: 'Beauty & Wellness', count: '35+', desc: 'Sephora, Jo Malone, Aesop, and emerging indie beauty brands', color: '#8B7355' },
  { name: 'Sports & Outdoor', count: '28+', desc: 'Nike, Adidas, REI flagship and specialty sports retailers', color: '#6B5A3E' },
  { name: 'Pop-Up & Flex Spaces', count: '60+', desc: 'Short-term, flexible formats for brand activations and limited drops', color: '#C9A84C' },
  { name: 'Tech & Innovation', count: '22+', desc: 'Apple, Samsung, Tesla, and cutting-edge tech retail experiences', color: '#9B8A6E' },
];

const leasingTypes = [
  { type: 'Flagship Store', sqft: '5,000–25,000 sq ft', term: '5–15 years', highlight: 'Premium anchor visibility' },
  { type: 'Inline Retail', sqft: '800–5,000 sq ft', term: '3–10 years', highlight: 'High foot traffic corridors' },
  { type: 'Pop-Up / Kiosk', sqft: '100–1,200 sq ft', term: '1 week–12 months', highlight: 'Maximum flexibility' },
  { type: 'Luxury Concourse', sqft: '2,000–15,000 sq ft', term: '5–20 years', highlight: 'Ultra-premium positioning' },
];

export default function Retail() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="retail" className="section-full py-32" style={{ background: 'rgba(255,255,255,0.02)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">Retail</p>
          <div className="divider-gold" />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1rem' }}>
            450+ Brands.<br /><span className="gold-text">One Destination.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 580, lineHeight: 1.8, marginBottom: '4rem' }}>
            From global luxury flagships to emerging DTC brands — American Dream offers every format, every tier, and every type of customer.
          </p>
        </motion.div>

        {/* Category grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {categories.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ border: '1px solid rgba(201,168,76,0.15)', borderRadius: 12, padding: '1.75rem', cursor: 'pointer', transition: 'all 0.3s', position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}
              whileHover={{ y: -4, borderColor: 'rgba(201,168,76,0.5)', background: 'rgba(201,168,76,0.05)' }}>
              <div style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontFamily: 'Playfair Display, serif', fontWeight: 700, color: c.color, lineHeight: 1, marginBottom: 8 }}>{c.count}</div>
              <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 15 }}>{c.name}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{c.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Leasing table */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}>
          <p className="section-label mb-6">Leasing Opportunities</p>
          <div style={{ border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 2fr', padding: '1rem 1.5rem', background: 'rgba(201,168,76,0.1)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
              <span>Format</span><span>Size</span><span>Term</span><span>Advantage</span>
            </div>
            {leasingTypes.map((l, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 2fr', padding: '1.25rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', alignItems: 'center' }}>
                <span style={{ fontWeight: 500, fontSize: 14 }}>{l.type}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{l.sqft}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{l.term}</span>
                <span style={{ fontSize: 12, color: 'var(--gold)', background: 'rgba(201,168,76,0.1)', padding: '4px 12px', borderRadius: 20, display: 'inline-block' }}>{l.highlight}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button className="btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Inquire About Leasing</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
