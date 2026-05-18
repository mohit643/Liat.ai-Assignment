export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(201,168,76,0.15)', padding: '3rem 2rem', textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#0D0D0D', fontWeight: 800, fontSize: 12, fontFamily: 'Playfair Display, serif' }}>AD</span>
        </div>
        <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600, letterSpacing: '0.1em' }}>AMERICAN DREAM</span>
      </div>
      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
        1 American Dream Way, East Rutherford, NJ 07073 · © 2025 American Dream · Commercial Leasing & Partnerships
      </p>
      <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.15)', marginTop: 12 }}>
        Built by LIAT.AI · Interactive Sales Platform
      </p>
    </footer>
  );
}
