import { useEffect } from 'react';

const GOLD = "#F5A623";

export default function MarqueeStrip() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const text = "✦ EPOXY FLOORING  ✦ WATERPROOFING  ✦ CAR PARKING COATING  ✦ INJECTION GROUTING  ✦ SELF LEVELLING  ✦ MEMBRANE WATERPROOFING  ✦ ANTI-SKID COATING  ✦ PU FLOORING  ✦ POLISHED CONCRETE  ";

  return (
    <div style={{
      background: '#0d0d0d',
      padding: '20px 0',
      overflow: 'hidden',
      borderTop: `1px solid rgba(245,166,35,0.2)`,
      borderBottom: `1px solid rgba(245,166,35,0.2)`
    }}>
      <div style={{
        display: 'flex',
        whiteSpace: 'nowrap',
        animation: 'marquee 25s linear infinite'
      }}>
        <span style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: '13px',
          fontWeight: 600,
          color: GOLD,
          letterSpacing: '3px',
          paddingRight: '100%'
        }}>
          {text + text}
        </span>
      </div>
    </div>
  );
}
