import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const brands = ['HERMÈS', 'LOUIS VUITTON', 'DIOR', 'BURBERRY', 'GUCCI', 'PRADA', 'SAINT LAURENT', 'BOTTEGA VENETA', 'VALENTINO', 'BALENCIAGA', 'FENDI', 'GIVENCHY'];

const features = [
  { title: 'Dedicated Luxury Concourse', desc: 'Architecturally distinct corridor designed with Parisian boulevard sensibility. Private entrance, valet, concierge services.' },
  { title: 'VIP Client Services', desc: 'Personal shopping suites, private event spaces, and dedicated host services for high-net-worth clientele.' },
  { title: 'Curated Atmosphere', desc: 'Controlled density, elevated materials, bespoke lighting design — a retail environment that matches the product.' },
  { title: 'Exclusive Brand Activations', desc: 'Runway-to-retail events, private launches, and invite-only experiences that no other regional property can host.' },
];

export default function Luxury() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="luxury" className="section-full py-32 relative overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div style={{ position: 'absolute', right: -200, top: '50%', transform: 'translateY(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
            <p className="section-label">Luxury Wing</p>
            <div className="divider-gold" />
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.5rem' }}>
              Where Luxury<br />Finds Its <span className="gold-text">Stage</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.85, marginBottom: '2.5rem', fontSize: 15 }}>
              The Luxury Concourse at American Dream is not a wing added to a mall. It is a purpose-built luxury retail environment — the only one of its kind in the tristate area — designed to serve the most demanding brands and their most discerning clients.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 2, minWidth: 2, height: 40, background: 'var(--gold)', marginTop: 4 }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{f.title}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            {/* Mock luxury image */}
            <div style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '4/5', position: 'relative', marginBottom: '2rem' }}>
              <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80" alt="Luxury retail" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,13,13,0.8) 0%, transparent 60%)' }} />
              <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 6 }}>The Luxury Concourse</div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>An Elevated World Apart</div>
              </div>
            </div>

            {/* Brand marquee */}
            <div style={{ overflow: 'hidden', padding: '1rem 0' }}>
              <p style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>Featured Brands</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {brands.map((b, i) => (
                  <span key={i} style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(201,168,76,0.7)', padding: '4px 10px', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2 }}>{b}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
