import { useState, useEffect } from 'react';

const GOLD = "#F5A623";
const LOGO_URL = "/Untitled design_20260522_061146_0000.png";

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const quickLinks = ['Home', 'Services', 'About', 'Gallery', 'Contact'];
  
  const services = [
    'Epoxy Floor Coating',
    'Epoxy Self-Levelling',
    'Cementitious Levelling',
    'Waterproofing Treatment',
    'APP Membrane',
    'Car Parking Coating',
    'Injection Grouting',
    'Polished Concrete',
    'PU Flooring'
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      background: '#060606',
      borderTop: `2px solid ${GOLD}`,
      padding: isMobile ? '40px 16px 0' : '60px 24px 0'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: isMobile ? '32px' : '48px',
          marginBottom: isMobile ? '32px' : '48px'
        }}>
          {/* Column 1 - Brand */}
          <div>
            <img 
              src={LOGO_URL} 
              alt="Buildonix Chemicals" 
              style={{ 
                width: isMobile ? '120px' : '160px', 
                height: 'auto',
                marginBottom: '16px',
                filter: 'drop-shadow(0 0 10px rgba(245,166,35,0.3))'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <h3 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '20px' : '24px',
              fontWeight: 700,
              color: GOLD,
              margin: '0 0 8px 0',
              letterSpacing: '1px'
            }}>
              BUILDONIX CHEMICALS
            </h3>
            <div style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '12px' : '14px',
              color: '#888888',
              marginBottom: '16px',
              letterSpacing: '2px'
            }}>
              YOUR STRENGTH PARTNER
            </div>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '13px' : '14px',
              color: '#aaaaaa',
              lineHeight: '1.7',
              margin: 0
            }}>
              High-performance construction chemical solutions for epoxy flooring, waterproofing, and surface protection. Serving residential, commercial, and industrial clients across India.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '18px' : '20px',
              fontWeight: 700,
              color: GOLD,
              margin: '0 0 20px 0',
              letterSpacing: '1px'
            }}>
              QUICK LINKS
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {quickLinks.map((link, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <button
                    onClick={() => scrollToSection(link)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '14px' : '15px',
                      color: '#cccccc',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'all 0.3s ease',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => {
                      if (!isMobile) {
                        e.target.style.color = GOLD;
                        e.target.style.paddingLeft = '8px';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isMobile) {
                        e.target.style.color = '#cccccc';
                        e.target.style.paddingLeft = '0';
                      }
                    }}
                  >
                    → {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services & Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '18px' : '20px',
              fontWeight: 700,
              color: GOLD,
              margin: '0 0 20px 0',
              letterSpacing: '1px'
            }}>
              OUR SERVICES
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {services.slice(0, 6).map((service, index) => (
                <li key={index} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: isMobile ? '13px' : '14px',
                  color: '#aaaaaa',
                  marginBottom: '8px',
                  paddingLeft: '16px',
                  position: 'relative'
                }}>
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    color: GOLD
                  }}>•</span>
                  {service}
                </li>
              ))}
            </ul>
            <a
              href="mailto:Buildonixchemicals@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: isMobile ? '13px' : '15px',
                color: GOLD,
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                wordBreak: 'break-word'
              }}
              onMouseEnter={(e) => {
                if (!isMobile) e.target.style.gap = '12px';
              }}
              onMouseLeave={(e) => {
                if (!isMobile) e.target.style.gap = '8px';
              }}
            >
              📧 Buildonixchemicals@gmail.com
            </a>
          </div>
        </div>

        {/* Social Icons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: isMobile ? '16px' : '20px',
          paddingBottom: isMobile ? '24px' : '32px',
          borderBottom: `1px solid rgba(245,166,35,0.2)`
        }}>
          <a
            href="https://wa.me/?text=Hi, I want to enquire about Buildonix Chemicals services."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: isMobile ? '44px' : '48px',
              height: isMobile ? '44px' : '48px',
              borderRadius: '50%',
              background: 'rgba(245,166,35,0.1)',
              border: `1px solid ${GOLD}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '20px' : '24px',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.target.style.background = GOLD;
                e.target.style.transform = 'translateY(-4px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.target.style.background = 'rgba(245,166,35,0.1)';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            💬
          </a>
          <a
            href="mailto:Buildonixchemicals@gmail.com"
            style={{
              width: isMobile ? '44px' : '48px',
              height: isMobile ? '44px' : '48px',
              borderRadius: '50%',
              background: 'rgba(245,166,35,0.1)',
              border: `1px solid ${GOLD}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '20px' : '24px',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.target.style.background = GOLD;
                e.target.style.transform = 'translateY(-4px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.target.style.background = 'rgba(245,166,35,0.1)';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            📧
          </a>
          <a
            href="#"
            style={{
              width: isMobile ? '44px' : '48px',
              height: isMobile ? '44px' : '48px',
              borderRadius: '50%',
              background: 'rgba(245,166,35,0.1)',
              border: `1px solid ${GOLD}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '20px' : '24px',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.target.style.background = GOLD;
                e.target.style.transform = 'translateY(-4px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.target.style.background = 'rgba(245,166,35,0.1)';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            📷
          </a>
        </div>

        {/* Bottom Bar */}
        <div style={{
          padding: isMobile ? '20px 0' : '24px 0',
          textAlign: 'center'
        }}>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: isMobile ? '12px' : '14px',
            color: '#888888',
            margin: 0,
            lineHeight: 1.6
          }}>
            © 2025 Buildonix Chemicals. All Rights Reserved. | <span style={{ color: GOLD }}>Your Strength Partner</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
