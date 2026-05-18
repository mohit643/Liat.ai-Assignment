import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const tabs = ['Concerts & Shows', 'Brand Activations', 'Corporate Events', 'Sports & Competitions'];

const tabContent = {
  'Concerts & Shows': {
    icon: '🎤',
    capacity: '5,000+',
    desc: 'State-of-the-art performing arts venues capable of hosting international touring artists, Broadway-style productions, and exclusive residencies.',
    features: ['5,000-seat main stage', 'Full production rigging', 'Backstage hospitality suites', 'VIP viewing areas', 'Broadcast-ready infrastructure'],
    past: ['BTS Pop-Up Experience', 'Netflix Live Events', 'Grammy Showcase Series'],
  },
  'Brand Activations': {
    icon: '🚀',
    capacity: '3M+ Impressions',
    desc: 'Immersive brand experiences embedded inside a live-traffic environment. Your activation reaches 40 million annual visitors across the property\'s prime zones.',
    features: ['Mall-wide digital signage network', 'Anchor activation zones', 'Social-first environments', 'Influencer collaboration spaces', 'Experiential retail formats'],
    past: ['Apple Vision Pro Launch', 'Nike Run Club Takeover', 'Dior Beauty Pop-Up'],
  },
  'Corporate Events': {
    icon: '🏛️',
    capacity: '2,000 delegates',
    desc: 'Purpose-built convention and exposition infrastructure for conferences, trade shows, and corporate gatherings — adjacent to 3 major hotels.',
    features: ['Exposition hall: 130,000 sq ft', 'Breakout meeting suites', 'Full A/V production', 'Dedicated loading & freight', 'On-site catering for 2,000+'],
    past: ['Retail Innovation Summit', 'NY Fashion Industry Forum', 'Brand Marketing Expo'],
  },
  'Sports & Competitions': {
    icon: '🏆',
    capacity: '8,000 spectators',
    desc: 'Indoor competition arenas spanning 8 sports categories — the only destination in North America where a championship weekend draws fans and shoppers simultaneously.',
    features: ['Multi-sport indoor arenas', 'Broadcast compounds', 'Athlete hospitality zones', 'Spectator grandstands', 'eSports competition stage'],
    past: ['National Cheerleading Championship', 'Indoor Ski World Cup Finals', 'NBA 2K League Finals'],
  },
};

const sponsorTiers = [
  { tier: 'Title Partner', price: '$5M+/yr', benefits: 'Naming rights, 360° activation, board-level partnership' },
  { tier: 'Presenting Sponsor', price: '$1–3M/yr', benefits: 'Category exclusivity, premium digital, event priority' },
  { tier: 'Category Partner', price: '$250K–$1M/yr', benefits: 'Dedicated activation zones, data & analytics' },
  { tier: 'Event Sponsor', price: 'Custom', benefits: 'Per-event packages, digital amplification' },
];

export default function Events() {
  const [activeTab, setActiveTab] = useState('Concerts & Shows');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const content = tabContent[activeTab];

  return (
    <section id="events" className="section-full py-32" style={{ background: 'rgba(0,0,0,0.4)' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">Events & Platform</p>
          <div className="divider-gold" />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1rem' }}>
            A Global Platform,<br /><span className="gold-text">Not Just a Building</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 580, lineHeight: 1.8, marginBottom: '3rem' }}>
            American Dream hosts 300+ events per year — from international touring acts to brand-defining activations. The property IS the venue.
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              style={{ padding: '10px 20px', borderRadius: 4, border: `1px solid ${activeTab === t ? 'var(--gold)' : 'rgba(255,255,255,0.1)'}`, background: activeTab === t ? 'rgba(201,168,76,0.15)' : 'transparent', color: activeTab === t ? 'var(--gold)' : 'rgba(255,255,255,0.6)', fontSize: 13, cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === t ? 600 : 400 }}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start', marginBottom: '5rem' }}>
          <div>
            <div style={{ fontSize: 40, marginBottom: 16 }}>{content.icon}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700, color: 'var(--gold)', marginBottom: 8 }}>{content.capacity}</div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '2rem' }}>{content.desc}</p>
            <div>
              <p style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 12 }}>Capabilities</p>
              {content.features.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 6, height: 6, background: 'var(--gold)', borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12, padding: '2rem', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 16 }}>Recent Highlights</p>
              {content.past.map((p, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: i < content.past.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✓</div>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{p}</span>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ width: '100%', textAlign: 'center' }} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Book This Venue →
            </button>
          </div>
        </motion.div>

        {/* Sponsorship tiers */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
          <p className="section-label mb-6">Sponsorship Tiers</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {sponsorTiers.map((s, i) => (
              <div key={i} style={{ border: `1px solid ${i === 0 ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.15)'}`, borderRadius: 12, padding: '1.5rem', background: i === 0 ? 'rgba(201,168,76,0.08)' : 'transparent' }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{s.tier}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--gold)', marginBottom: 10 }}>{s.price}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{s.benefits}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
