import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Property from './components/Property';
import Retail from './components/Retail';
import Luxury from './components/Luxury';
import Dining from './components/Dining';
import Entertainment from './components/Entertainment';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#0D0D0D', color: 'white', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Property />
      <Retail />
      <Luxury />
      <Dining />
      <Entertainment />
      <Events />
      <Contact />
      <Footer />
    </div>
  );
}
