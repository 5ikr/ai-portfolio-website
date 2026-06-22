import React, { useEffect, useRef, useState } from 'react';

const StatCard = ({ value, label, delay }) => {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -12;
    const rotY = ((x - cx) / cx) * 12;
    setStyle({
      transform: `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04, 1.04, 1.04)`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      className="relative bg-stark-white/5 border border-stark-white/10 rounded-2xl p-8 cursor-default overflow-hidden group hover:border-electric-blue/50 transition-colors duration-300"
    >
      {/* Glow spot that follows card tilt */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(5,93,255,0.08), transparent 70%)' }}
      />
      <p className="font-['Outfit'] text-[56px] font-black text-stark-white leading-none mb-2 group-hover:text-electric-blue transition-colors duration-300">{value}</p>
      <p className="font-['Inter'] text-[13px] font-light uppercase tracking-[0.2em] text-stark-white/50">{label}</p>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const bodyRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Floating orb parallax on mouse
  const orbRef = useRef(null);
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!orbRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 40;
      const y = (e.clientY / innerHeight - 0.5) * 40;
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { value: '5+', label: 'Years Experience', delay: 0 },
    { value: '80+', label: 'Projects Delivered', delay: 100 },
    { value: '30+', label: 'Happy Clients', delay: 200 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-section-gap px-margin-mobile md:px-margin-desktop w-full bg-deep-black overflow-hidden"
      id="about"
    >
      {/* Background decorative orb */}
      <div
        ref={orbRef}
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(5,93,255,0.08) 0%, transparent 70%)',
          transition: 'transform 0.15s ease-out',
        }}
      />

      {/* Animated grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-container-max mx-auto">

        {/* Section Label */}
        <div
          className={`flex items-center gap-3 mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0ms' }}
        >
          <span className="w-8 h-px bg-electric-blue inline-block" />
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.3em] text-electric-blue">About Me</span>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left: Headline */}
          <div className="lg:col-span-5">
            <h2
              ref={headlineRef}
              className={`font-['Playfair_Display'] font-bold italic text-[52px] md:text-[64px] leading-[1.05] text-stark-white mb-12 transition-all duration-900 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '150ms' }}
            >
              Subtraction
              <br />
              is the highest
              <br />
              form of{' '}
              <span className="text-electric-blue not-italic font-['Outfit'] font-black tracking-tighter">addition.</span>
            </h2>

            {/* Stats cards */}
            <div className="grid grid-cols-1 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                  style={{ transitionDelay: `${300 + stat.delay}ms` }}
                >
                  <StatCard {...stat} />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Body text + decorative element */}
          <div
            ref={bodyRef}
            className={`lg:col-span-7 transition-all duration-900 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* 3D floating card behind text */}
            <div className="relative mb-10 p-px rounded-3xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))' }}
            >
              <div className="rounded-3xl p-10 bg-stark-white/[0.03]">
                <p className="font-['Inter'] text-[18px] md:text-[20px] font-light text-stark-white/80 leading-[1.75] tracking-wide mb-8">
                  Based in Stockholm, my practice is rooted in the Scandinavian principles of{' '}
                  <span className="text-stark-white font-normal">functionalism and minimalism.</span>{' '}
                  I believe that a user interface should serve as a quiet canvas, allowing the core content and narrative to speak with undivided authority.
                </p>
                <p className="font-['Inter'] text-[18px] md:text-[20px] font-light text-stark-white/80 leading-[1.75] tracking-wide">
                  By stripping away ornamental excess, I expose the underlying grid and typographic rhythm. The result is an aesthetic that is{' '}
                  <span className="text-electric-blue font-normal">uncompromisingly modern</span>
                  , utilizing stark contrast and deliberate negative space to create a sense of{' '}
                  <span className="text-stark-white font-normal">digital luxury.</span>
                </p>
              </div>
            </div>

            {/* Tags */}
            <div
              className={`flex flex-wrap gap-3 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: '600ms' }}
            >
              {['Stockholm Based', 'Scandinavian Design', 'Editorial Aesthetics', 'Digital Luxury', 'Minimalism'].map((tag, i) => (
                <span
                  key={i}
                  className="font-['Inter'] text-[11px] uppercase tracking-[0.2em] border border-stark-white/15 text-stark-white/50 px-4 py-2 rounded-full hover:border-electric-blue hover:text-electric-blue transition-all duration-300 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
