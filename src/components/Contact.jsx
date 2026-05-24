import { useState, useEffect } from 'react';

const GOLD = "#F5A623";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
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

  const services = [
    'Epoxy Floor Coating',
    'Epoxy Self-Levelling Flooring',
    'Cementitious Self-Levelling',
    'Waterproofing Treatment',
    'APP Membrane Waterproofing',
    'Car Parking PU Coating',
    'Injection Grouting',
    'Polished Concrete',
    'Heavy Duty PU Flooring'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.service) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', service: '', message: '' });
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" style={{
      background: '#0A0A0A',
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
            fontSize: isMobile ? '28px' : isTablet ? '40px' : '48px',
            fontWeight: 700,
            color: GOLD,
            margin: '0 0 12px 0',
            letterSpacing: isMobile ? '1px' : '2px',
            textTransform: 'uppercase',
            lineHeight: 1.2
          }}>
            CONTACT & ENQUIRY
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: isMobile ? '14px' : '18px',
            color: '#888888',
            margin: 0
          }}>
            Get in touch with us for your construction chemical needs
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '60px'
        }}>
          {/* Left Column - Contact Info */}
          <div>
            <h3 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '24px' : '28px',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: isMobile ? '24px' : '32px',
              letterSpacing: '1px'
            }}>
              Get In Touch
            </h3>

            {/* Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '16px' : '20px', marginBottom: isMobile ? '24px' : '32px' }}>
              <div style={{
                background: '#111111',
                padding: isMobile ? '20px' : '24px',
                borderRadius: '8px',
                border: `1px solid rgba(245,166,35,0.2)`,
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? '12px' : '16px'
              }}>
                <div style={{ fontSize: isMobile ? '28px' : '32px' }}>📧</div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: isMobile ? '12px' : '14px',
                    color: '#888888',
                    marginBottom: '4px',
                    letterSpacing: '1px'
                  }}>
                    EMAIL
                  </div>
                  <a
                    href="mailto:Buildonixchemicals@gmail.com"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '13px' : '16px',
                      color: GOLD,
                      textDecoration: 'none',
                      fontWeight: 500,
                      wordBreak: 'break-word'
                    }}
                  >
                    Buildonixchemicals@gmail.com
                  </a>
                </div>
              </div>

              <div style={{
                background: '#111111',
                padding: isMobile ? '20px' : '24px',
                borderRadius: '8px',
                border: `1px solid rgba(245,166,35,0.2)`,
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? '12px' : '16px'
              }}>
                <div style={{ fontSize: isMobile ? '28px' : '32px' }}>📍</div>
                <div>
                  <div style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: isMobile ? '12px' : '14px',
                    color: '#888888',
                    marginBottom: '4px',
                    letterSpacing: '1px'
                  }}>
                    COVERAGE
                  </div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '14px' : '16px',
                    color: '#FFFFFF',
                    fontWeight: 500
                  }}>
                    Pan India
                  </div>
                </div>
              </div>

              <div style={{
                background: '#111111',
                padding: isMobile ? '20px' : '24px',
                borderRadius: '8px',
                border: `1px solid rgba(245,166,35,0.2)`,
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? '12px' : '16px'
              }}>
                <div style={{ fontSize: isMobile ? '28px' : '32px' }}>🕐</div>
                <div>
                  <div style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: isMobile ? '12px' : '14px',
                    color: '#888888',
                    marginBottom: '4px',
                    letterSpacing: '1px'
                  }}>
                    RESPONSE TIME
                  </div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '14px' : '16px',
                    color: '#FFFFFF',
                    fontWeight: 500
                  }}>
                    Within 24 hours
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/?text=Hi, I want to enquire about Buildonix Chemicals services."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                background: '#25D366',
                color: '#FFFFFF',
                padding: isMobile ? '16px 24px' : '18px 32px',
                borderRadius: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: isMobile ? '14px' : '16px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(37,211,102,0.3)'
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 6px 25px rgba(37,211,102,0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 20px rgba(37,211,102,0.3)';
                }
              }}
            >
              <span style={{ fontSize: isMobile ? '20px' : '24px' }}>💬</span>
              WhatsApp Quick Enquiry
            </a>
          </div>

          {/* Right Column - Enquiry Form */}
          <div style={{
            background: '#111111',
            padding: isMobile ? '28px 20px' : '40px',
            borderRadius: '12px',
            border: `1px solid rgba(245,166,35,0.2)`
          }}>
            <h3 style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: isMobile ? '24px' : '28px',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: isMobile ? '20px' : '24px',
              letterSpacing: '1px'
            }}>
              Send Enquiry
            </h3>

            {submitted ? (
              <div style={{
                background: 'rgba(37,211,102,0.1)',
                border: '2px solid #25D366',
                padding: isMobile ? '20px' : '24px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: isMobile ? '40px' : '48px', marginBottom: '12px' }}>✅</div>
                <div style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontSize: isMobile ? '18px' : '20px',
                  fontWeight: 700,
                  color: '#25D366',
                  marginBottom: '8px'
                }}>
                  Enquiry Received!
                </div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: isMobile ? '13px' : '14px',
                  color: '#cccccc'
                }}>
                  We'll contact you within 24 hours.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: isMobile ? '16px' : '20px' }}>
                  <label style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#cccccc',
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500
                  }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: isMobile ? '12px' : '14px',
                      background: '#1a1a1a',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '14px' : '15px',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.border = `1px solid ${GOLD}`;
                      e.target.style.boxShadow = `0 0 10px rgba(245,166,35,0.3)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.border = '1px solid rgba(255,255,255,0.1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: isMobile ? '16px' : '20px' }}>
                  <label style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#cccccc',
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500
                  }}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: isMobile ? '12px' : '14px',
                      background: '#1a1a1a',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '14px' : '15px',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.border = `1px solid ${GOLD}`;
                      e.target.style.boxShadow = `0 0 10px rgba(245,166,35,0.3)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.border = '1px solid rgba(255,255,255,0.1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: isMobile ? '16px' : '20px' }}>
                  <label style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#cccccc',
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500
                  }}>
                    Service *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: isMobile ? '12px' : '14px',
                      background: '#1a1a1a',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '14px' : '15px',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      boxSizing: 'border-box',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.border = `1px solid ${GOLD}`;
                      e.target.style.boxShadow = `0 0 10px rgba(245,166,35,0.3)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.border = '1px solid rgba(255,255,255,0.1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: isMobile ? '20px' : '24px' }}>
                  <label style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '13px' : '14px',
                    color: '#cccccc',
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 500
                  }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    style={{
                      width: '100%',
                      padding: isMobile ? '12px' : '14px',
                      background: '#1a1a1a',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: isMobile ? '14px' : '15px',
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      resize: 'vertical',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.border = `1px solid ${GOLD}`;
                      e.target.style.boxShadow = `0 0 10px rgba(245,166,35,0.3)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.border = '1px solid rgba(255,255,255,0.1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: GOLD,
                    color: '#0A0A0A',
                    border: 'none',
                    padding: isMobile ? '14px' : '16px',
                    borderRadius: '8px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: isMobile ? '15px' : '16px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 4px 20px rgba(245,166,35,0.4)`
                  }}
                  onMouseEnter={(e) => {
                    if (!isMobile) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = `0 6px 25px rgba(245,166,35,0.6)`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isMobile) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = `0 4px 20px rgba(245,166,35,0.4)`;
                    }
                  }}
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
