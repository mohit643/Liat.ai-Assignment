import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = ['Home','Property','Retail','Luxury','Dining','Entertainment','Events','Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setActive(id); setMenuOpen(false); }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      style={{ background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('Home')}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#0D0D0D', fontWeight: 800, fontSize: 14, fontFamily: 'Playfair Display, serif' }}>AD</span>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.1em', color: 'white', fontFamily: 'Playfair Display, serif' }}>AMERICAN DREAM</div>
            <div style={{ fontSize: 9, letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase' }}>East Rutherford, NJ</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {sections.slice(1).map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}
              style={{ color: active === s ? 'var(--gold)' : 'rgba(255,255,255,0.65)', background: 'none', border: 'none' }}>
              {s}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="btn-primary" onClick={() => scrollTo('Contact')} style={{ padding: '10px 24px', fontSize: 11 }}>
            Schedule a Meeting
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div style={{ width: 24, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ height: 1.5, background: 'var(--gold)', display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
            <span style={{ height: 1.5, background: 'var(--gold)', display: 'block', opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }} />
            <span style={{ height: 1.5, background: 'var(--gold)', display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ background: 'rgba(13,13,13,0.98)', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
            {sections.map(s => (
              <button key={s} onClick={() => scrollTo(s)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '14px 24px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.8)', fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}>
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
