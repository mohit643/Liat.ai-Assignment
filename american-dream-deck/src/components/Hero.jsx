import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '3M+', label: 'Sq Ft' },
  { value: '450+', label: 'Retailers' },
  { value: '40M', label: 'Annual Visitors' },
  { value: '$5B', label: 'Development Cost' },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 300); }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section-full flex items-center justify-center relative overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Background video / image fallback */}
      <div className="absolute inset-0 z-0">
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1555529669-2269763671c0?w=1920&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.35)'
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,13,0.3) 0%, rgba(13,13,13,0.7) 60%, rgba(13,13,13,1) 100%)' }} />
        {/* Gold glow */}
        <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6" style={{ paddingTop: 100 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <p className="section-label mb-6">East Rutherford, New Jersey · The Future of Retail</p>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 40 }} transition={{ duration: 1, delay: 0.4 }}
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '1.5rem' }}>
          The World's Most<br />
          <span className="gold-text">Ambitious</span> Mall
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }} transition={{ duration: 0.8, delay: 0.7 }}
          style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '0 auto 2.5rem', lineHeight: 1.8 }}>
          3 million square feet. 450+ brands. Indoor ski slopes, theme parks, luxury flagships, and 40 million reasons to be here.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }} transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap gap-4 justify-center mb-16">
          <button className="btn-primary" onClick={() => scrollTo('contact')}>Schedule a Tour</button>
          <button className="btn-outline" onClick={() => scrollTo('property')}>Explore Property</button>
        </motion.div>

        {/* Stats bar */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }} transition={{ duration: 0.8, delay: 1.2 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 8, overflow: 'hidden' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: 'rgba(13,13,13,0.8)', padding: '1.5rem 1rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}
        onClick={() => scrollTo('property')}>
        <span style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
      </motion.div>
    </section>
  );
}
