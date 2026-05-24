import { useState, useEffect } from 'react';

const GOLD = "#F5A623";

export default function WhyChooseUs() {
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

  const reasons = [
    { icon: '🏆', title: 'Quality Products & Materials', desc: 'Premium grade construction chemicals' },
    { icon: '👷', title: 'Skilled & Experienced Team', desc: 'Expert professionals with 10+ years' },
    { icon: '⏱️', title: 'Timely Project Execution', desc: 'On-time delivery guaranteed' },
    { icon: '💰', title: 'Competitive Pricing', desc: 'Best value for your investment' },
    { icon: '📋', title: 'Long-Term Warranty', desc: 'Extended warranty on all services' },
    { icon: '🤝', title: 'Complete Client Satisfaction', desc: '100% customer happiness focus' },
    { icon: '🔍', title: 'Transparent Dealings', desc: 'Honest and ethical practices' },
    { icon: '🌐', title: 'Wide Pan-India Connectivity', desc: 'Service across all major cities' },
    { icon: '💡', title: 'We Listen & Provide Solutions', desc: 'Customer-centric approach' }
  ];

  return (
    <section style={{
      background: '#060606',
      padding: isMobile ? '60px 16px' : isTablet ? '70px 24px' : '80px 24px',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '40px' : '60px' }}>
          <h2 style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontSize: isMobile ? '24px' : isTablet ? '36px' : '48px',
            fontWeight: 700,
            color: GOLD,
            margin: '0',
            letterSpacing: isMobile ? '0.5px' : '2px',
            textTransform: 'uppercase',
            lineHeight: 1.2,
            padding: isMobile ? '0 10px' : '0'
          }}>
            WHY CHOOSE BUILDONIX CHEMICALS
          </h2>
        </div>

        {/* Reasons Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: isMobile ? '20px' : '24px'
        }}>
          {reasons.map((reason, index) => (
            <div
              key={index}
              style={{
                background: '#111111',
                padding: isMobile ? '20px' : '28px',
                borderRadius: '8px',
                borderLeft: `4px solid ${GOLD}`,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateX(8px)';
                  e.currentTarget.style.boxShadow = `0 4px 20px rgba(245,166,35,0.2)`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }
              }}
              onTouchStart={(e) => {
                e.currentTarget.style.transform = 'translateX(8px)';
                e.currentTarget.style.boxShadow = `0 4px 20px rgba(245,166,35,0.2)`;
              }}
              onTouchEnd={(e) => {
                setTimeout(() => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }, 300);
              }}
            >
              <div style={{
                fontSize: isMobile ? '32px' : '36px',
                marginBottom: '12px'
              }}>
                {reason.icon}
              </div>
              <h3 style={{
                fontFamily: 'Rajdhani, sans-serif',
                fontSize: isMobile ? '16px' : '18px',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: '0 0 8px 0',
                letterSpacing: '0.5px',
                lineHeight: 1.3
              }}>
                {reason.title}
              </h3>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: isMobile ? '13px' : '14px',
                color: '#888888',
                margin: 0,
                lineHeight: '1.5'
              }}>
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
