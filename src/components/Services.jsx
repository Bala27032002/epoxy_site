import { useState, useEffect } from 'react';
import ServiceCard from './ServiceCard';

const GOLD = "#F5A623";

export default function Services() {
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
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629817/YO/AM/YZ/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "FLOORING",
      title: "Epoxy Floor Coating",
      desc: "Premium epoxy flooring system — chemical resistant, seamless, high-gloss finish for factories, warehouses & showrooms.",
      features: [
        "Chemical & stain resistant",
        "Anti-slip finish available",
        "Custom RAL colours",
        "CFTRI food-grade approved"
      ],
      price: "Starting ₹30/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Epoxy Floor Coating"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629822/WT/BK/MJ/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "FLOORING",
      title: "Epoxy Self-Levelling Flooring",
      desc: "High-gloss self-smoothing epoxy finish, 0.5–3mm thickness. Fast cure — foot traffic in 8 hours. Seamless and hygienic.",
      features: [
        "0.5–3mm application",
        "Foot traffic in 8 hours",
        "Seamless joint-free",
        "Bacteria & fungus resistant"
      ],
      price: "Starting ₹35/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Epoxy Self-Levelling Flooring"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629827/AV/ZH/PH/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "LEVELLING",
      title: "Cementitious Self-Levelling",
      desc: "Free-flowing rapid-hardening levelling compound, 3–10mm single layer. Walkable in 3 hours, ready for coverings in 48 hours.",
      features: [
        "3–10mm single application",
        "Walkable in 3 hours",
        "Pumpable & fast install",
        "Excellent flat surface finish"
      ],
      price: "Starting ₹40/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Cementitious Self-Levelling"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629859/AI/JX/EV/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "WATERPROOFING",
      title: "Waterproofing Treatment",
      desc: "Two-component elastomeric acrylic polymer cementitious waterproofing for roofs, bathrooms, tanks & swimming pools.",
      features: [
        "Crack-bridging elastomeric",
        "Roof, tank & bathroom",
        "Excellent weathering resistance",
        "Long-lasting protection"
      ],
      price: "Starting ₹35/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Waterproofing Treatment"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629874/US/FN/FK/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "WATERPROOFING",
      title: "APP Membrane Waterproofing",
      desc: "Torch-on APP modified bitumen membranes with fibreglass reinforcement. 10-year warranty, 25–30 year service life.",
      features: [
        "10-year warranty",
        "25–30 year life expectancy",
        "Flexible at -15°C",
        "For terraces, bridges & roofs"
      ],
      price: "Starting ₹55/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: APP Membrane Waterproofing"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629913/HG/DW/IM/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "COATING",
      title: "Car Parking PU Coating",
      desc: "High-build polyurethane anti-skid car park protection for MLCP decks, service centres, warehouses & loading bays.",
      features: [
        "Anti-skid profiled surface",
        "Chemical & acid resistant",
        "Multiple colour options",
        "1–2.5mm high-build coat"
      ],
      price: "Starting ₹45/sq ft",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Car Parking PU Coating"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340629973/RN/PP/WA/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "REPAIR",
      title: "Injection Grouting",
      desc: "Structural crack repair by pressure-injecting epoxy, PU or cement grouts into cracks and voids in concrete structures.",
      features: [
        "Epoxy & PU based grouts",
        "Restores structural integrity",
        "Prevents water leakage",
        "Pressure/vacuum injection"
      ],
      price: "Get Quote",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Injection Grouting"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340630015/KZ/US/ZH/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "FLOORING",
      title: "Polished Concrete",
      desc: "High-gloss diamond-polished concrete for retail, industrial and commercial spaces. Stronger, more durable and beautiful.",
      features: [
        "High-gloss mirror finish",
        "Reduces maintenance cost",
        "Stronger & more durable",
        "Retail & industrial use"
      ],
      price: "Get Quote",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Polished Concrete"
    },
    {
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340630032/YZ/NV/YM/59104284/anti-skid-flooring-services-500x500.jpg",
      badge: "FLOORING",
      title: "Heavy Duty PU Flooring",
      desc: "Self-smoothing polyurethane flooring 2–5mm thickness. Outstanding wear & chemical resistance for food, pharma & industry.",
      features: [
        "2–5mm thickness",
        "Food & pharma grade",
        "Semi-wet zone suitable",
        "Seamless & hygienic"
      ],
      price: "Get Quote",
      mailto: "Buildonixchemicals@gmail.com?subject=Enquiry: Heavy Duty PU Flooring"
    }
  ];

  return (
    <section id="services" style={{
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
            OUR CORE SERVICES
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: isMobile ? '14px' : '18px',
            color: '#888888',
            margin: 0
          }}>
            Complete Construction Chemical Solutions
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: isMobile ? '24px' : '32px'
        }}>
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} isMobile={isMobile} isTablet={isTablet} />
          ))}
        </div>
      </div>
    </section>
  );
}
