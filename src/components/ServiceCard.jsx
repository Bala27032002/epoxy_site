import { useState } from 'react';

const GOLD = "#F5A623";

export default function ServiceCard({ image, badge, title, desc, features, price, mailto, isMobile, isTablet }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 300)}
      style={{
        background: '#111111',
        borderRadius: '12px',
        overflow: 'hidden',
        border: isHovered ? `1px solid ${GOLD}` : '1px solid rgba(245,166,35,0.25)',
        transition: 'all 0.3s ease',
        transform: isHovered && !isMobile ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: isHovered ? `0 8px 30px rgba(245,166,35,0.3)` : '0 4px 15px rgba(0,0,0,0.3)',
        cursor: 'pointer'
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: isMobile ? '180px' : '200px', overflow: 'hidden' }}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            transform: isHovered && !isMobile ? 'scale(1.05)' : 'scale(1)'
          }}
          onError={(e) => {
            e.target.style.background = '#1a1a1a';
          }}
        />
        {/* Badge */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: GOLD,
          color: '#0A0A0A',
          padding: isMobile ? '5px 12px' : '6px 14px',
          borderRadius: '4px',
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '11px' : '12px',
          fontWeight: 700,
          letterSpacing: '1px'
        }}>
          {badge}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: isMobile ? '20px' : '24px' }}>
        {/* Title */}
        <h3 style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '20px' : '22px',
          fontWeight: 700,
          color: '#FFFFFF',
          margin: '0 0 12px 0',
          letterSpacing: '0.5px',
          lineHeight: 1.3
        }}>
          {title}
        </h3>

        {/* Description */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: isMobile ? '13px' : '14px',
          color: '#888888',
          lineHeight: '1.6',
          margin: '0 0 16px 0'
        }}>
          {desc}
        </p>

        {/* Features */}
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: '0 0 20px 0'
        }}>
          {features.map((feature, index) => (
            <li key={index} style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '12px' : '13px',
              color: '#aaaaaa',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              lineHeight: 1.5
            }}>
              <span style={{ color: GOLD, fontSize: '14px', flexShrink: 0 }}>✔</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price */}
        <div style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: isMobile ? '18px' : '20px',
          fontWeight: 700,
          color: GOLD,
          marginBottom: '16px'
        }}>
          {price}
        </div>

        {/* CTA Button */}
        <a
          href={`mailto:${mailto}`}
          style={{
            display: 'block',
            textAlign: 'center',
            background: isHovered ? GOLD : 'transparent',
            color: isHovered ? '#0A0A0A' : GOLD,
            border: `2px solid ${GOLD}`,
            padding: isMobile ? '12px 20px' : '12px 24px',
            borderRadius: '6px',
            fontFamily: 'Inter, sans-serif',
            fontSize: isMobile ? '13px' : '14px',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.3s ease'
          }}
        >
          Get Enquiry →
        </a>
      </div>
    </div>
  );
}
