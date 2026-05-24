import { useEffect, useState } from 'react';

const GOLD = "#F5A623";
const BLUE = "#1A72C4";
const DARK = "#0A0A0A";
const LOGO_URL = "/Untitled design_20260522_061146_0000.png";

export default function Hero() {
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

  useEffect(() => {
    // Inject keyframes for floating animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      @keyframes floatAlt {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: '500+', label: 'Projects' },
    { value: '10+', label: 'Years Experience' },
    { value: 'Pan India', label: 'Coverage' },
    { value: '100%', label: 'Quality Assured' }
  ];

  return (
    <section id="home" style={{
      minHeight: '100vh',
      background: `radial-gradient(circle at 20% 50%, rgba(245,166,35,0.15) 0%, transparent 50%),
                   radial-gradient(circle at 80% 50%, rgba(26,114,196,0.15) 0%, transparent 50%),
                   ${DARK}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: isMobile ? '100px 20px 40px' : isTablet ? '100px 40px 50px' : '100px 24px 60px'
    }}>
      {/* Floating Particles */}
      {!isMobile && [...Array(15)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: i % 3 === 0 ? '8px' : '6px',
            height: i % 3 === 0 ? '8px' : '6px',
            background: GOLD,
            borderRadius: '50%',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.random() * 0.4,
            animation: `${i % 2 === 0 ? 'float' : 'floatAlt'} ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            boxShadow: `0 0 10px ${GOLD}`
          }}
        />
      ))}

      {/* Main Content */}
      <div style={{
        textAlign: 'center',
        zIndex: 10,
        maxWidth: isMobile ? '100%' : isTablet ? '700px' : '900px',
        width: '100%'
      }}>
        {/* Logo */}
        <img 
          src={LOGO_URL} 
          alt="Buildonix Chemicals Logo" 
          style={{
            width: isMobile ? '150px' : isTablet ? '180px' : '220px',
            height: 'auto',
            marginBottom: isMobile ? '16px' : '24px',
            filter: 'drop-shadow(0 0 20px rgba(245,166,35,0.4))',
            animation: 'float 4s ease-in-out infinite'
          }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />

        {/* Brand Name */}
        <h1 style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '36px' : isTablet ? '52px' : '64px',
          fontWeight: 900,
          color: GOLD,
          margin: '0 0 8px 0',
          letterSpacing: isMobile ? '1px' : '2px',
          textShadow: `0 0 30px rgba(245,166,35,0.5)`,
          lineHeight: 1.2
        }}>
          BUILDONIX
        </h1>

        <div style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '16px' : isTablet ? '20px' : '24px',
          fontWeight: 600,
          color: '#aaaaaa',
          letterSpacing: isMobile ? '4px' : isTablet ? '6px' : '8px',
          marginBottom: isMobile ? '16px' : '24px'
        }}>
          CHEMICALS
        </div>

        {/* Tagline Badge */}
        <div style={{
          display: 'inline-block',
          background: `linear-gradient(135deg, ${GOLD}, #d4941f)`,
          color: DARK,
          padding: isMobile ? '8px 20px' : '10px 28px',
          borderRadius: '50px',
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '13px' : '16px',
          fontWeight: 700,
          letterSpacing: isMobile ? '1px' : '2px',
          marginBottom: isMobile ? '16px' : '24px',
          boxShadow: `0 4px 20px rgba(245,166,35,0.4)`
        }}>
          YOUR STRENGTH PARTNER
        </div>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: isMobile ? '14px' : isTablet ? '16px' : '18px',
          color: '#cccccc',
          lineHeight: '1.8',
          marginBottom: isMobile ? '28px' : '40px',
          maxWidth: isMobile ? '100%' : '700px',
          margin: `0 auto ${isMobile ? '28px' : '40px'}`,
          padding: isMobile ? '0 10px' : '0'
        }}>
          High-Performance Epoxy Flooring, Waterproofing & Construction Chemical Solutions
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: isMobile ? '12px' : '16px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: isMobile ? '40px' : '60px',
          padding: isMobile ? '0 10px' : '0'
        }}>
          <button
            onClick={() => scrollToSection('services')}
            style={{
              background: GOLD,
              color: DARK,
              border: 'none',
              padding: isMobile ? '14px 24px' : '16px 32px',
              borderRadius: '8px',
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '14px' : '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: `0 4px 20px rgba(245,166,35,0.4)`,
              whiteSpace: 'nowrap'
            }}
            onTouchStart={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = `0 6px 25px rgba(245,166,35,0.6)`;
            }}
            onTouchEnd={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = `0 4px 20px rgba(245,166,35,0.4)`;
            }}
          >
            Explore Services →
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            style={{
              background: 'transparent',
              color: GOLD,
              border: `2px solid ${GOLD}`,
              padding: isMobile ? '14px 24px' : '16px 32px',
              borderRadius: '8px',
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '14px' : '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap'
            }}
            onTouchStart={(e) => {
              e.target.style.background = GOLD;
              e.target.style.color = DARK;
            }}
            onTouchEnd={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = GOLD;
            }}
          >
            Contact Us
          </button>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: isMobile ? '16px' : '24px',
          padding: isMobile ? '20px 16px' : '24px',
          background: 'rgba(17,17,17,0.6)',
          borderRadius: '12px',
          border: `1px solid rgba(245,166,35,0.2)`,
          backdropFilter: 'blur(10px)',
          maxWidth: '100%'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{ 
              textAlign: 'center',
              padding: isMobile ? '8px' : '12px'
            }}>
              <div style={{
                fontFamily: 'Rajdhani, sans-serif',
                fontSize: isMobile ? '18px' : isTablet ? '22px' : '24px',
                fontWeight: 700,
                color: GOLD,
                marginBottom: '4px'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: isMobile ? '10px' : isTablet ? '12px' : '13px',
                color: '#888888',
                letterSpacing: '0.5px'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
