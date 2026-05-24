import { useState, useEffect } from 'react';

const GOLD = "#F5A623";
const DARK = "#0A0A0A";
const LOGO_URL = "/Untitled design_20260522_061146_0000.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.5)' : 'none',
      transition: 'all 0.3s ease',
      borderBottom: scrolled ? `1px solid rgba(245,166,35,0.2)` : 'none'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: isMobile ? '12px 16px' : '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo & Brand */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: isMobile ? '8px' : '12px', 
          cursor: 'pointer',
          flex: 1
        }}
             onClick={() => scrollToSection('home')}>
          <img 
            src={LOGO_URL} 
            alt="Buildonix Chemicals" 
            style={{ 
              width: isMobile ? '80px' : '130px', 
              height: 'auto',
              filter: 'drop-shadow(0 0 10px rgba(245,166,35,0.3))'
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontSize: isMobile ? '16px' : '20px',
            fontWeight: 700,
            color: GOLD,
            letterSpacing: '1px'
          }}>
            BUILDONIX CHEMICALS
          </span>
        </div>

        {/* Desktop Nav Links */}
        {!isMobile && (
          <div style={{
            display: 'flex',
            gap: '32px',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', gap: '32px' }}>
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: activeSection === link.id ? GOLD : '#FFFFFF',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    padding: '8px 0',
                    borderBottom: activeSection === link.id ? `2px solid ${GOLD}` : '2px solid transparent',
                    transition: 'all 0.3s ease',
                    letterSpacing: '0.5px'
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== link.id) e.target.style.color = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== link.id) e.target.style.color = '#FFFFFF';
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="mailto:Buildonixchemicals@gmail.com?subject=Free Quote Request"
              style={{
                background: GOLD,
                color: DARK,
                padding: '12px 24px',
                borderRadius: '6px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(245,166,35,0.3)',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(245,166,35,0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(245,166,35,0.3)';
              }}
            >
              📧 Get Free Quote
            </a>
          </div>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: `2px solid ${GOLD}`,
              color: GOLD,
              padding: '8px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        )}
      </div>

      {/* Mobile Menu Drawer */}
      {isMobile && mobileMenuOpen && (
        <div style={{
          background: 'rgba(17,17,17,0.98)',
          backdropFilter: 'blur(10px)',
          padding: '20px',
          borderTop: `1px solid rgba(245,166,35,0.2)`,
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              style={{
                display: 'block',
                width: '100%',
                background: 'none',
                border: 'none',
                color: activeSection === link.id ? GOLD : '#FFFFFF',
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px',
                fontWeight: 500,
                cursor: 'pointer',
                padding: '16px',
                textAlign: 'left',
                borderBottom: `1px solid rgba(255,255,255,0.1)`,
                transition: 'all 0.3s ease'
              }}
              onTouchStart={(e) => {
                e.currentTarget.style.background = 'rgba(245,166,35,0.1)';
              }}
              onTouchEnd={(e) => {
                e.currentTarget.style.background = 'none';
              }}
            >
              {link.label}
            </button>
          ))}
          <a
            href="mailto:Buildonixchemicals@gmail.com?subject=Free Quote Request"
            style={{
              display: 'block',
              background: GOLD,
              color: DARK,
              padding: '16px',
              borderRadius: '6px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 600,
              textDecoration: 'none',
              textAlign: 'center',
              marginTop: '16px'
            }}
          >
            📧 Get Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}
