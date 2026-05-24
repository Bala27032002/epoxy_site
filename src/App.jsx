import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700;900&family=Inter:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Set body styles
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.background = '#0A0A0A';
    document.body.style.overflowX = 'hidden';

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{
      fontFamily: 'Inter, sans-serif',
      color: '#FFFFFF',
      minHeight: '100vh'
    }}>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <Services />
      <WhyChooseUs />
      <About />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
