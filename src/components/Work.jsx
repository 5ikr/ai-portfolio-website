import React, { useEffect, useRef, useState } from 'react';

/* ─── Marquee ticker ─────────────────────────────────── */
const Marquee = ({ text, speed = 40, inverted = false }) => {
  const items = Array(8).fill(text);
  return (
    <div className="overflow-hidden whitespace-nowrap select-none pointer-events-none"
      style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
    >
      <style>{`
        @keyframes marquee-left  { from { transform: translateX(0)    } to { transform: translateX(-50%) } }
        @keyframes marquee-right { from { transform: translateX(-50%) } to { transform: translateX(0)    } }
      `}</style>
      <span className="inline-block"
        style={{ animation: `${inverted ? 'marquee-right' : 'marquee-left'} ${speed}s linear infinite` }}
      >
        {[...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-6 mx-6">
            <span className="font-['Outfit'] font-black text-[72px] md:text-[100px] uppercase tracking-tighter text-stark-white/[0.06]">{t}</span>
            <span className="w-3 h-3 rounded-full bg-electric-blue/30 flex-shrink-0" />
          </span>
        ))}
      </span>
    </div>
  );
};

/* ─── useTilt hook — reusable 3D mouse tracking ─────── */
function useTilt(strength = 12) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
    const ny = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
    setTilt({ x: ny * -strength, y: nx * strength });
  };
  const onMouseEnter = () => setHovered(true);
  const onMouseLeave = () => { setTilt({ x: 0, y: 0 }); setHovered(false); };

  const style = {
    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
    transition: hovered ? 'transform 0.1s ease-out' : 'transform 0.55s ease-out',
  };

  return { ref, tilt, hovered, style, handlers: { onMouseMove, onMouseEnter, onMouseLeave } };
}

const imageParallaxStyle = (hovered, imgX, imgY, image) => ({
  backgroundImage: `url('${image}')`,
  transform: hovered ? `scale(1.08) translate(${imgX}px, ${imgY}px)` : 'scale(1)',
  transition: hovered ? 'transform 0.12s ease-out' : 'transform 0.55s ease-out',
});

const CardExploreLink = ({ hovered }) => (
  <span className="inline-flex items-center gap-2 font-['Inter'] text-[11px] uppercase tracking-[0.2em] transition-colors duration-400"
    style={{ color: hovered ? '#055dff' : 'rgba(255,255,255,0.3)' }}
  >
    Explore <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
  </span>
);

const CardBottomLine = ({ hovered }) => (
  <div className="absolute bottom-0 left-0 h-0.5 bg-electric-blue transition-all duration-500 ease-out"
    style={{ width: hovered ? '100%' : '0%' }}
  />
);

/* ─── Shared Card 2 interaction shell ─────────────────── */
const CardShell = ({ innerClassName = '', innerStyle = {}, children }) => {
  const { ref, tilt, hovered, style, handlers } = useTilt(6);
  const imgX = tilt.y * 0.5;
  const imgY = tilt.x * -0.5;

  return (
    <a href="#" className="block cursor-pointer" ref={ref} {...handlers}>
      <div style={{
        ...style,
        boxShadow: hovered ? '0 60px 120px -30px rgba(5,93,255,0.3)' : '0 20px 60px -20px rgba(0,0,0,0.6)',
        transition: (style.transition || '') + ', box-shadow 0.5s ease',
      }}>
        <div
          className={`overflow-hidden rounded-[24px] border transition-colors duration-400 ${innerClassName}`}
          style={{
            borderColor: hovered ? 'rgba(5,93,255,0.55)' : 'rgba(255,255,255,0.07)',
            ...innerStyle,
          }}
        >
          {children({ hovered, imgX, imgY })}
        </div>
      </div>
    </a>
  );
};

/* ─── Card 1: Full-bleed hero ────────────────────────── */
const Card1 = ({ project }) => (
  <CardShell innerClassName="relative" innerStyle={{ height: 560 }}>
    {({ hovered, imgX, imgY }) => (
      <>
        <div className="absolute inset-0 bg-cover bg-center"
          style={imageParallaxStyle(hovered, imgX, imgY, project.image)}
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.65) 100%)' }}
        />
        <div className="absolute top-4 right-6 font-['Outfit'] font-black select-none pointer-events-none transition-colors duration-500"
          style={{ fontSize: 160, lineHeight: 1, color: hovered ? 'rgba(5,93,255,0.22)' : 'rgba(255,255,255,0.05)', letterSpacing: '-0.05em' }}
        >01</div>
        <div className="absolute bottom-0 left-0 right-0 p-10">
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.35em] text-electric-blue mb-4 block">{project.category}</span>
          <h3 className="font-['Playfair_Display'] italic font-bold text-[52px] md:text-[64px] leading-[0.95] tracking-tight mb-6 transition-colors duration-400"
            style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.9)' }}
          >{project.title}</h3>
          <CardExploreLink hovered={hovered} />
        </div>
        <CardBottomLine hovered={hovered} />
      </>
    )}
  </CardShell>
);

/* ─── Card 2: Split panel ─────────────────────────────── */
const Card2 = ({ project }) => (
  <CardShell innerClassName="grid grid-cols-5" innerStyle={{ minHeight: 480 }}>
    {({ hovered, imgX, imgY }) => (
      <>
        <div className="col-span-2 bg-deep-black p-8 flex flex-col justify-between relative overflow-hidden">
          <div>
            <span className="font-['Outfit'] font-black text-[90px] text-electric-blue/10 leading-none block" style={{ letterSpacing: '-0.05em' }}>02</span>
          </div>
          <div>
            <span className="font-['Inter'] text-[10px] uppercase tracking-[0.35em] text-electric-blue mb-5 block">{project.category}</span>
            <h3 className="font-['Outfit'] font-black text-[34px] leading-[0.95] tracking-tighter mb-6 transition-colors duration-400"
              style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.9)' }}
            >{project.title}</h3>
            <CardExploreLink hovered={hovered} />
          </div>
          <CardBottomLine hovered={hovered} />
        </div>
        <div className="col-span-3 relative overflow-hidden">
          <div className="absolute inset-[-12px] bg-cover bg-center"
            style={imageParallaxStyle(hovered, imgX, imgY, project.image)}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(2,2,2,0.55) 0%, transparent 40%)' }} />
        </div>
      </>
    )}
  </CardShell>
);

/* ─── Card 3: Stacked typographic ────────────────────── */
const Card3 = ({ project }) => (
  <CardShell>
    {({ hovered, imgX, imgY }) => (
      <>
        <div className="relative overflow-hidden" style={{ height: 260 }}>
          <div className="absolute inset-[-12px] bg-cover bg-center"
            style={imageParallaxStyle(hovered, imgX, imgY, project.image)}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(2,2,2,1) 100%)' }} />
          <div className="absolute top-5 left-5">
            <span className="font-['Inter'] text-[10px] uppercase tracking-[0.3em] px-3 py-1.5 rounded-full border border-electric-blue text-electric-blue bg-deep-black/60 backdrop-blur-sm">{project.category}</span>
          </div>
        </div>
        <div className="bg-deep-black p-8 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-['Outfit'] font-black text-[36px] leading-[0.9] tracking-tighter mb-1.5 transition-colors duration-400"
                style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.9)' }}
              >{project.title}</h3>
              <span className="font-['Playfair_Display'] italic text-[16px] text-stark-white/25">Web Application</span>
            </div>
            <span className="font-['Outfit'] font-black text-[60px] text-electric-blue/12 leading-none" style={{ letterSpacing: '-0.05em' }}>03</span>
          </div>
          <div className="mt-6">
            <CardExploreLink hovered={hovered} />
          </div>
          <CardBottomLine hovered={hovered} />
        </div>
      </>
    )}
  </CardShell>
);

/* ─── Card 4: Diagonal oblique ───────────────────────── */
const Card4 = ({ project }) => (
  <CardShell innerClassName="relative" innerStyle={{ minHeight: 520 }}>
    {({ hovered, imgX, imgY }) => (
      <>
        <div className="absolute top-0 right-0 overflow-hidden rounded-[24px]"
          style={{ width: '65%', height: '65%', clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        >
          <div className="absolute inset-[-12px] bg-cover bg-center"
            style={imageParallaxStyle(hovered, imgX, imgY, project.image)}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(2,2,2,0.8) 0%, transparent 50%)' }} />
        </div>
        <div className="relative z-10 p-10 flex flex-col justify-between overflow-hidden" style={{ minHeight: 520 }}>
          <div>
            <span className="font-['Outfit'] font-black select-none pointer-events-none transition-colors duration-500"
              style={{ fontSize: 110, lineHeight: 1, letterSpacing: '-0.06em', color: hovered ? 'rgba(5,93,255,0.2)' : 'rgba(255,255,255,0.04)' }}
            >04</span>
          </div>
          <div>
            <span className="font-['Inter'] text-[10px] uppercase tracking-[0.4em] text-electric-blue block mb-4">{project.category}</span>
            <h3 className="font-['Playfair_Display'] italic font-bold text-[44px] leading-[1.0] mb-8 transition-colors duration-400"
              style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.9)' }}
            >{project.title}</h3>
            <div className="flex items-center justify-between">
              <div className="flex gap-2 flex-wrap">
                {['Mobile', 'iOS', 'Branding'].map(tag => (
                  <span key={tag} className="font-['Inter'] text-[9px] uppercase tracking-[0.2em] border text-stark-white/30 px-3 py-1 rounded-full transition-all duration-400"
                    style={{ borderColor: hovered ? 'rgba(5,93,255,0.4)' : 'rgba(255,255,255,0.12)' }}
                  >{tag}</span>
                ))}
              </div>
              <CardExploreLink hovered={hovered} />
            </div>
          </div>
          <CardBottomLine hovered={hovered} />
        </div>
      </>
    )}
  </CardShell>
);

/* ─── Main Work section ──────────────────────────────── */
const Work = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.05 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Aura Fashion",
      category: "E-Commerce Redesign",
      image:
        "https://i.pinimg.com/originals/b1/f0/fd/b1f0fdfd78184ac8ba5f7ff2d6679f86.gif",
    },
    {
      title: "Kvadrat Architecture",
      category: "Editorial Platform",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBbJCXwo_G_g7QQ_R9dbvCO7U35b0QQlp4PstpMML-cM_cMEr49VZv1fRKvwfpFluK72LditKi6fVMnQG6N7YtZgvBVlR_iGrvW_waQX68p5T8BUw8oCP7n2TbgdNTqdiX_zr2gWT1ttv96Z09B03QcWlIBkbL7tOJ2usQWl9NMFqEZmUSWUc8Ukr0mOM3f7btp5zwcq-uGe8QAUKOHsdnHrF8Aq0s_cqg3DgLcx9xbwLfKMsaDA-OeEyEZoCWo0iIy9RPdY93FB88B",
    },
    {
      title: "Ledger FinTech",
      category: "Web Application",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBB199sCG7jFsFU1V22Nv-0KOSrdI-1HytGY6de5ynL_MyLXaj2enruilEw6G8r56yyQqzjfRJGA8nlOuTGm6dZOWK6pq-2Rr62luNE-YU6RA8Xfnqj7yrf9A1ZASM-pwU3cucahSs-Tv8cKzeU1E9ayTgIsXOSi6HDNhnTaZ_mBzMJynxMZomdu-ebVXsAcanrIk95r6En7tA4xofloEDMgIZHULMUhCVwFsMnOPqy_rh4OB_bh__L9C3samWoe89GlEzm-zQUcABy",
    },
    {
      title: "Voss Roasters",
      category: "Mobile Application",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD9m8EN4TDuQD0-Vt4G0eKIEv0nfEsDjRz0VruDupFfjfHZjbQ9J99eE85Ofh27UWzf_XrWtvDuRvNPYIWo4TmC1RivdK9UxFqI5S3rAqX-5Expu9PieD8wONKuVJ6yJnYoKlw9gZvikK1cWsNZ1b3CXPcdeflvt8xgoRabxCYN_0Px5W-ze4iK7bzhrVbERjB0lKC-qwsv1QpsnsxP84EzX4RhNj5wZUhFqTyHsZYQmR-NhYFzO4vIS2y3gEiLGbXfNdzPRgmN6",
    },
  ];

  const reveal = (delay) => ({
    className: `transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section ref={sectionRef} className="bg-deep-black overflow-hidden" id="work">

      {/* Header */}
      <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <span className="w-8 h-px bg-electric-blue" />
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.35em] text-electric-blue">Selected Work</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-4">
          <h2 {...reveal(0)} className={`md:col-span-8 font-['Playfair_Display'] italic font-bold leading-[0.9] text-stark-white ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'} transition-all duration-700`}
            style={{ fontSize: 'clamp(56px, 9vw, 120px)', letterSpacing: '-0.02em' }}
          >
            What I've{' '}
            <span className="not-italic font-['Outfit'] font-black text-electric-blue">built.</span>
          </h2>
          <p {...reveal(180)} className={`md:col-span-4 font-['Inter'] text-[15px] font-light text-stark-white/40 leading-relaxed self-end pb-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '180ms' }}
          >
            A curated selection of recent projects spanning e-commerce, editorial, fintech, and mobile.
          </p>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mb-20 -mx-4">
        <Marquee text="SELECTED PROJECTS" speed={50} />
        <Marquee text="CASE STUDIES — 2024" speed={35} inverted />
      </div>

      {/* Project grid */}
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-32 space-y-8">

        {/* Row 1 — full bleed */}
        <div {...reveal(100)} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          style={{ transitionDelay: '100ms' }}
        >
          <Card1 project={projects[0]} />
        </div>

        {/* Row 2 — asymmetric two-column */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div {...reveal(200)} className={`md:col-span-7 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <Card2 project={projects[1]} />
          </div>
          <div {...reveal(300)} className={`md:col-span-5 md:mt-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <Card3 project={projects[2]} />
          </div>
        </div>

        {/* Row 3 — diagonal oblique full width */}
        <div {...reveal(400)} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <Card4 project={projects[3]} />
        </div>
      </div>
    </section>
  );
};

export default Work;
