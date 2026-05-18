import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const demographics = [
  { subject: 'HHI $100K+', A: 72 },
  { subject: 'Age 18-45', A: 65 },
  { subject: 'College Edu', A: 78 },
  { subject: 'Urban/Suburban', A: 85 },
  { subject: 'Brand Loyal', A: 70 },
  { subject: 'Int\'l Visitors', A: 45 },
];

const visitorData = [
  { month: 'Jan', visitors: 2.8 },
  { month: 'Feb', visitors: 2.5 },
  { month: 'Mar', visitors: 3.2 },
  { month: 'Apr', visitors: 3.8 },
  { month: 'May', visitors: 4.1 },
  { month: 'Jun', visitors: 4.5 },
  { month: 'Jul', visitors: 4.8 },
  { month: 'Aug', visitors: 4.6 },
  { month: 'Sep', visitors: 3.9 },
  { month: 'Oct', visitors: 3.5 },
  { month: 'Nov', visitors: 4.2 },
  { month: 'Dec', visitors: 5.1 },
];

const facts = [
  { icon: '📍', title: 'Prime Location', desc: '10 minutes from NYC. Accessible via NJ Transit, major highways, and the Meadowlands sports complex.' },
  { icon: '🏙️', title: '20M Catchment', desc: 'Greater NYC Metro area — the single largest consumer market in North America within a 30-mile radius.' },
  { icon: '✈️', title: 'Global Gateway', desc: 'Adjacent to Newark Liberty International Airport. 100M+ passengers annually within 15-minute reach.' },
  { icon: '🏟️', title: 'Sports & Culture Hub', desc: 'Co-located with MetLife Stadium, home of the NFL Giants & Jets, drawing 80,000+ per event.' },
];

export default function Property() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="property" className="section-full py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">The Property</p>
          <div className="divider-gold" />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700, maxWidth: 700, lineHeight: 1.15, marginBottom: '1rem' }}>
            Not Just a Mall. A <span className="gold-text">Metropolitan Destination.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 600, lineHeight: 1.8, marginBottom: '4rem' }}>
            American Dream sits at the intersection of sport, entertainment, luxury retail, and culture — drawing visitors who don't come to browse. They come to experience.
          </p>
        </motion.div>

        {/* 4 fact cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {facts.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="stat-card">
              <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{f.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            <p className="section-label mb-3">Visitor Demographics</p>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={demographics}>
                <PolarGrid stroke="rgba(201,168,76,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
                <Radar dataKey="A" stroke="#C9A84C" fill="#C9A84C" fillOpacity={0.25} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}>
            <p className="section-label mb-3">Monthly Visitor Traffic (Millions)</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={visitorData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 8, color: 'white' }} />
                <Bar dataKey="visitors" radius={[4,4,0,0]}>
                  {visitorData.map((_, i) => <Cell key={i} fill={i === 11 ? '#C9A84C' : 'rgba(201,168,76,0.4)'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
