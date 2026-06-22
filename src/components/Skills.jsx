import React, { useEffect, useRef, useState } from 'react';

const MagneticSkill = ({ skill, index }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    setPos({ x: dx * 0.35, y: dy * 0.35 });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) scale(${hovered ? 1.08 : 1})`,
        transition: hovered ? 'transform 0.15s ease-out' : 'transform 0.5s ease-out',
      }}
      className="cursor-default"
    >
      <span
        className="relative inline-flex items-center gap-3 font-['Inter'] text-[13px] font-light uppercase tracking-[0.2em] px-6 py-3 rounded-full border overflow-hidden group"
        style={{
          borderColor: hovered ? 'rgba(5,93,255,0.8)' : 'rgba(255,255,255,0.12)',
          color: hovered ? '#fff' : 'rgba(255,255,255,0.5)',
          transition: 'border-color 0.3s, color 0.3s',
          boxShadow: hovered ? '0 0 30px rgba(5,93,255,0.3), inset 0 0 30px rgba(5,93,255,0.08)' : 'none',
        }}
      >
        {/* Glow fill on hover */}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(5,93,255,0.15), transparent)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />
        <span className="relative z-10 font-['Outfit'] font-black text-[10px] text-electric-blue">0{index + 1}</span>
        <span className="relative z-10">{skill}</span>
      </span>
    </div>
  );
};

const Skills = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Floating particle orbs
  const orbs = [
    { w: 300, h: 300, top: '10%', left: '5%', delay: '0s', dur: '8s' },
    { w: 200, h: 200, top: '60%', right: '8%', delay: '2s', dur: '11s' },
    { w: 150, h: 150, top: '30%', left: '60%', delay: '4s', dur: '9s' },
  ];

  const skills = [
    "UI/UX Design", "Design Systems", "Wireframing", "Prototyping",
    "Interaction Design", "Figma Mastery", "Frontend Architecture", "Tailwind CSS",
    "Motion Design", "Brand Identity"
  ];

  return (
    <section ref={sectionRef} className="relative py-section-gap px-margin-mobile md:px-margin-desktop bg-deep-black overflow-hidden" id="skills">

      {/* Pulsing animated orbs */}
      <style>{`
        @keyframes orb-float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
      `}</style>
      {orbs.map((orb, i) => (
        <div key={i} className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.w, height: orb.h,
            top: orb.top, left: orb.left, right: orb.right,
            background: 'radial-gradient(circle, rgba(5,93,255,0.12), transparent 70%)',
            animation: `orb-float ${orb.dur} ${orb.delay} ease-in-out infinite`,
          }}
        />
      ))}

      {/* 3D rotating decorative ring */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:block">
        <div style={{ perspective: '500px' }}>
          <div
            className="w-64 h-64 rounded-full border-2 border-electric-blue/15"
            style={{
              transform: 'rotateX(70deg) rotateZ(20deg)',
              boxShadow: 'inset 0 0 60px rgba(5,93,255,0.08)',
              animation: 'orb-float 12s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-container-max mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <span className="w-8 h-px bg-electric-blue" />
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.3em] text-electric-blue">Expertise</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left headline */}
          <div className="lg:col-span-4">
            <h2
              className={`font-['Outfit'] font-black text-[56px] md:text-[72px] leading-[0.9] tracking-tighter text-stark-white transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              What
              <br />
              I<br />
              <span className="text-electric-blue">do.</span>
            </h2>
            <p
              className={`font-['Inter'] text-[15px] font-light text-stark-white/50 mt-8 leading-relaxed transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '200ms' }}
            >
              A curated set of disciplines refined over 5+ years of practice.
            </p>
          </div>

          {/* Right: magnetic skill tags */}
          <div className="lg:col-span-8 flex flex-wrap gap-4">
            {skills.map((skill, i) => (
              <div
                key={i}
                className={`transition-all duration-600 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <MagneticSkill skill={skill} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
