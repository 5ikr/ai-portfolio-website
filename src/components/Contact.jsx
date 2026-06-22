import React, { useEffect, useRef, useState } from 'react';

const Contact = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const btnRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [textTilt, setTextTilt] = useState({ x: 0, y: 0 });
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const [btnHovered, setBtnHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 3D mouse text tilt
  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTextTilt({ x: y * -6, y: x * 6 });
  };

  // Magnetic button
  const handleBtnMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setBtnPos({ x: x * 0.4, y: y * 0.4 });
  };

  const handleBtnMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
    setBtnHovered(false);
  };

  // Floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    dur: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-section-gap px-margin-mobile md:px-margin-desktop bg-deep-black overflow-hidden text-center"
      id="contact"
    >
      <style>{`
        @keyframes particle-float {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-40px) scale(1.2); opacity: 0.8; }
        }
        @keyframes glitch-1 {
          0%, 100% { clip-path: inset(0 0 90% 0); transform: translate(-2px, 0); }
          25% { clip-path: inset(50% 0 30% 0); transform: translate(2px, 0); }
          50% { clip-path: inset(20% 0 60% 0); transform: translate(-1px, 0); }
          75% { clip-path: inset(80% 0 5% 0); transform: translate(1px, 0); }
        }
        @keyframes glitch-2 {
          0%, 100% { clip-path: inset(80% 0 0 0); transform: translate(2px, 0); }
          33% { clip-path: inset(10% 0 70% 0); transform: translate(-2px, 0); }
          66% { clip-path: inset(60% 0 20% 0); transform: translate(1px, 0); }
        }
      `}</style>

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} className="absolute rounded-full bg-electric-blue pointer-events-none"
          style={{
            width: p.size, height: p.size,
            left: `${p.x}%`, top: `${p.y}%`,
            animation: `particle-float ${p.dur}s ${p.delay}s ease-in-out infinite`,
            opacity: 0.3,
          }}
        />
      ))}

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-['Outfit'] font-black text-[25vw] text-stark-white/[0.025] leading-none whitespace-nowrap">
          HELLO
        </span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className="w-8 h-px bg-electric-blue" />
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.3em] text-electric-blue">Get In Touch</span>
          <span className="w-8 h-px bg-electric-blue" />
        </div>

        {/* 3D tilting headline */}
        <div
          style={{
            transform: `perspective(800px) rotateX(${textTilt.x}deg) rotateY(${textTilt.y}deg)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <p
            className={`font-['Inter'] text-[14px] font-light uppercase tracking-[0.3em] text-stark-white/40 mb-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            Ready to collaborate?
          </p>

          {/* Glitch email */}
          <div
            className={`relative inline-block mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <a
              href="mailto:hello@studiomnml.com"
              className="relative font-['Playfair_Display'] italic font-bold text-[36px] md:text-[56px] text-stark-white hover:text-electric-blue transition-colors duration-500 group block"
            >
              hello@studiomnml.com
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-electric-blue group-hover:w-full transition-all duration-500" />
            </a>
          </div>
        </div>

        {/* Magnetic CTA button */}
        <div
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="inline-block" style={{ perspective: '400px' }}>
            <a
              ref={btnRef}
              href="mailto:hello@studiomnml.com"
              onMouseMove={handleBtnMouseMove}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={handleBtnMouseLeave}
              style={{
                transform: `translate(${btnPos.x}px, ${btnPos.y}px) perspective(400px) rotateX(${-btnPos.y * 0.1}deg) rotateY(${btnPos.x * 0.1}deg)`,
                transition: btnHovered ? 'transform 0.15s ease-out' : 'transform 0.5s ease-out',
                boxShadow: btnHovered ? '0 20px 60px rgba(5,93,255,0.4)' : '0 4px 20px rgba(0,0,0,0.3)',
              }}
              className="inline-flex items-center gap-4 font-['Inter'] text-[13px] font-medium uppercase tracking-[0.25em] bg-electric-blue text-stark-white px-10 py-5 rounded-full hover:bg-stark-white hover:text-deep-black transition-colors duration-300"
            >
              Start a Project
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
