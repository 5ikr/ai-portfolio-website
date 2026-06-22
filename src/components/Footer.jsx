import React, { useRef, useState } from 'react';

const FooterLink = ({ href, children }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.3,
      y: (e.clientY - rect.top - rect.height / 2) * 0.3,
    });
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setPos({ x: 0, y: 0 }); setHovered(false); }}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: hovered ? 'transform 0.12s ease-out, color 0.3s' : 'transform 0.5s ease-out, color 0.3s',
        color: hovered ? '#fff' : 'rgba(255,255,255,0.4)',
      }}
      className="font-['Inter'] text-[12px] uppercase tracking-[0.2em] inline-block"
    >
      {children}
    </a>
  );
};

const Footer = () => {
  const [logoTilt, setLogoTilt] = useState({ x: 0, y: 0 });
  const logoRef = useRef(null);

  const handleLogoMouseMove = (e) => {
    const rect = logoRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setLogoTilt({ x: y * -15, y: x * 15 });
  };

  return (
    <footer className="w-full pt-section-gap pb-12 bg-deep-black border-t border-stark-white/8 relative overflow-hidden">
      {/* Decorative 3D grid perspective floor */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: 'perspective(300px) rotateX(60deg)',
          transformOrigin: 'bottom center',
        }}
      />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        {/* Big 3D Logo */}
        <div className="mb-20 flex justify-center">
          <div
            ref={logoRef}
            onMouseMove={handleLogoMouseMove}
            onMouseLeave={() => setLogoTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(600px) rotateX(${logoTilt.x}deg) rotateY(${logoTilt.y}deg)`,
              transition: 'transform 0.2s ease-out',
            }}
            className="cursor-default"
          >
            <span
              className="font-['Outfit'] font-black text-[64px] md:text-[100px] text-stark-white/10 leading-none tracking-tighter select-none hover:text-stark-white/20 transition-colors duration-500"
            >
              STUDIO_MNML
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-stark-white/8 pt-10">
          <span className="font-['Outfit'] font-black text-[16px] text-stark-white tracking-tighter">
            STUDIO_MNML
          </span>

          <div className="flex gap-8">
            <FooterLink href="#">Email</FooterLink>
            <FooterLink href="#">LinkedIn</FooterLink>
            <FooterLink href="#">GitHub</FooterLink>
            <FooterLink href="#">Dribbble</FooterLink>
          </div>

          <div className="font-['Inter'] text-[11px] font-light uppercase tracking-[0.2em] text-stark-white/25">
            © 2024 All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
