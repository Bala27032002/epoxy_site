import { useState, useEffect } from 'react';

const GOLD = "#F5A623";

export default function About() {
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
  const infoRows = [
    { label: 'Category', value: 'Waterproofing & Epoxy Flooring' },
    { label: 'Business Type', value: 'Distributor & Service Provider' },
    { label: 'Service Area', value: 'Pan India' },
    { label: 'Email', value: 'Buildonixchemicals@gmail.com', isEmail: true }
  ];

  const specialities = [
    'Complete client satisfaction',
    'Ethical business policies',
    'Live in touch with our customers',
    'Transparent dealings',
    'Wide connectivity',
    'We listen, we understand, we provide solutions',
    'A great experience with happy clients'
  ];

  return (
    <section id="about" style={{
      background: '#0A0A0A',
      padding: isMobile ? '60px 16px' : isTablet ? '70px 24px' : '80px 24px',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '60px',
          alignItems: 'start'
        }}>
          {/* Left Column - About Text */}
          <div>
            {/* Badge */}
            <div style={{
              display: 'inline-block',
              background: 'rgba(245,166,35,0.1)',
              color: GOLD,
              padding: isMobile ? '6px 16px' : '8px 20px',
              borderRadius: '50px',
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '12px' : '13px',
              fontWeight: 700,
              letterSpacing: isMobile ? '1px' : '2px',
              marginBottom: isMobile ? '16px' : '20px',
              border: `1px solid rgba(245,166,35,0.3)`
            }}>
              WHO WE ARE
            </div>

            {/* Heading */}
            <h2 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '28px' : isTablet ? '36px' : '42px',
              fontWeight: 700,
              color: GOLD,
              margin: '0 0 24px 0',
              letterSpacing: '1px',
              lineHeight: 1.2
            }}>
              Buildonix Chemicals
            </h2>

            {/* Description Paragraphs */}
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '14px' : '16px',
              color: '#cccccc',
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              At Buildonix Chemicals, we specialise in delivering high-performance construction chemical solutions that enhance the durability, aesthetics, and integrity of your spaces. With a strong commitment to quality and customer satisfaction, we bring innovation and reliability to every project.
            </p>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '14px' : '16px',
              color: '#cccccc',
              lineHeight: '1.8',
              marginBottom: '32px'
            }}>
              We are distributors, service providers and specialists in epoxy flooring and waterproofing — serving residential, commercial and industrial clients with transparent dealings and ethical practices across India.
            </p>

            {/* Info Table */}
            <div style={{
              background: '#111111',
              borderRadius: '8px',
              overflow: 'hidden',
              border: `1px solid rgba(245,166,35,0.2)`
            }}>
              {infoRows.map((row, index) => (
                <div
                  key={index}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '140px 1fr',
                    padding: isMobile ? '12px 16px' : '16px 20px',
                    borderBottom: index < infoRows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    gap: isMobile ? '4px' : '20px'
                  }}
                >
                  <div style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    fontWeight: 700,
                    color: GOLD,
                    letterSpacing: '0.5px'
                  }}>
                    {row.label}:
                  </div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#cccccc'
                  }}>
                    {row.isEmail ? (
                      <a
                        href={`mailto:${row.value}`}
                        style={{
                          color: '#cccccc',
                          textDecoration: 'none',
                          transition: 'color 0.3s ease',
                          wordBreak: 'break-word'
                        }}
                        onMouseEnter={(e) => e.target.style.color = GOLD}
                        onMouseLeave={(e) => e.target.style.color = '#cccccc'}
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Specialities Card */}
          <div style={{
            background: '#111111',
            padding: isMobile ? '28px 20px' : '40px',
            borderRadius: '12px',
            border: `2px solid ${GOLD}`,
            boxShadow: `0 4px 30px rgba(245,166,35,0.2)`,
            position: 'relative'
          }}>
            {/* Corner Accent */}
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: isMobile ? '60px' : '80px',
              height: isMobile ? '60px' : '80px',
              background: `linear-gradient(135deg, transparent 50%, ${GOLD} 50%)`,
              opacity: 0.1
            }} />

            <h3 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '24px' : '28px',
              fontWeight: 700,
              color: GOLD,
              margin: '0 0 28px 0',
              letterSpacing: '1px',
              textAlign: 'center'
            }}>
              Our Specialities
            </h3>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {specialities.map((item, index) => (
                <li
                  key={index}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '14px' : '15px',
                    color: '#cccccc',
                    marginBottom: '16px',
                    paddingLeft: '28px',
                    position: 'relative',
                    lineHeight: '1.6'
                  }}
                >
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    color: GOLD,
                    fontSize: '18px'
                  }}>
                    ◆
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
