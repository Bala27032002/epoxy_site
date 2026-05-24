import { useState, useEffect } from 'react';

const GOLD = "#F5A623";

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState(null);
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

  const images = [
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629817/YO/AM/YZ/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629822/WT/BK/MJ/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629827/AV/ZH/PH/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629859/AI/JX/EV/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629874/US/FN/FK/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629913/HG/DW/IM/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340629973/RN/PP/WA/59104284/anti-skid-flooring-services-500x500.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2023/9/340630015/KZ/US/ZH/59104284/anti-skid-flooring-services-500x500.jpg"
  ];

  return (
    <>
      <section id="gallery" style={{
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
              fontSize: isMobile ? '28px' : isTablet ? '40px' : '48px',
              fontWeight: 700,
              color: GOLD,
              margin: '0',
              letterSpacing: isMobile ? '1px' : '2px',
              textTransform: 'uppercase',
              lineHeight: 1.2
            }}>
              OUR WORK GALLERY
            </h2>
          </div>

          {/* Gallery Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: isMobile ? '16px' : '20px'
          }}>
            {images.map((image, index) => (
              <div
                key={index}
                onClick={() => setLightboxImage(image)}
                style={{
                  position: 'relative',
                  height: isMobile ? '220px' : '280px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: `1px solid rgba(245,166,35,0.2)`,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.boxShadow = `0 8px 25px rgba(245,166,35,0.3)`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onError={(e) => {
                    e.target.style.background = '#1a1a1a';
                  }}
                />
                {/* Hover Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => !isMobile && (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={(e) => !isMobile && (e.currentTarget.style.opacity = '0')}
                >
                  <span style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: isMobile ? '18px' : '20px',
                    fontWeight: 700,
                    color: GOLD,
                    letterSpacing: '2px'
                  }}>
                    VIEW
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: isMobile ? '10px' : '20px',
            cursor: 'pointer'
          }}
        >
          <img
            src={lightboxImage}
            alt="Gallery Fullscreen"
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              objectFit: 'contain',
              borderRadius: '8px',
              boxShadow: `0 0 50px rgba(245,166,35,0.5)`
            }}
          />
          <button
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'absolute',
              top: isMobile ? '15px' : '30px',
              right: isMobile ? '15px' : '30px',
              background: GOLD,
              color: '#0A0A0A',
              border: 'none',
              width: isMobile ? '40px' : '50px',
              height: isMobile ? '40px' : '50px',
              borderRadius: '50%',
              fontSize: isMobile ? '20px' : '24px',
              cursor: 'pointer',
              fontWeight: 700,
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!isMobile) e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              if (!isMobile) e.target.style.transform = 'scale(1)';
            }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
