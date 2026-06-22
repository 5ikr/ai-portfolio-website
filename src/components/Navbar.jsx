import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const navRef = useRef(null);

  // Scroll detection — tighten glass on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const ids = ['about', 'work', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveLink(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const glassBase = {
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-500 ease-out"
        style={{
          top: scrolled ? 12 : 20,
          width: scrolled ? 'min(680px, 90vw)' : 'min(780px, 92vw)',
        }}
      >
        {/* Glass pill */}
        <div
          className="relative rounded-full overflow-hidden"
          style={{
            ...glassBase,
            background: scrolled
              ? 'rgba(5, 8, 12, 0.75)'
              : 'rgba(8, 12, 20, 0.55)',
            border: '1px solid rgba(255,255,255,0.10)',
            boxShadow: scrolled
              ? '0 8px 40px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.08)'
              : '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
            transition: 'background 0.5s ease, box-shadow 0.5s ease',
          }}
        >
          {/* Top edge shimmer highlight */}
          <div
            className="absolute top-0 left-6 right-6 h-px pointer-events-none"
            style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent)' }}
          />

          {/* Inner glow pulse when not scrolled */}
          {!scrolled && (
            <div className="absolute inset-0 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% -20%, rgba(5,93,255,0.12), transparent 60%)' }}
            />
          )}

          <div className="flex items-center justify-between px-5 md:px-7 h-10 md:h-11">
            {/* Logo */}
            <a
              href="#"
              className="font-outfit font-black text-[13px] md:text-[14px] text-stark-white tracking-tighter whitespace-nowrap relative group"
              style={{ letterSpacing: '-0.02em' }}
            >
              STUDIO_MNML
              <span
                className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-400"
                style={{ background: 'linear-gradient(to right, rgba(5,93,255,0.8), transparent)' }}
              />
            </a>
            
            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ label, href }) => {
                const isActive = activeLink === href.replace('#', '');
                return (
                  <a
                    key={label}
                    href={href}
                    className="relative px-3.5 py-1.5 rounded-full font-inter text-[10px] uppercase tracking-[0.22em] transition-colors duration-300"
                    style={{ color: isActive ? '#fff' : 'rgba(255,255,255,0.45)' }}
                  >
                    {/* Active pill */}
                    {isActive && (
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'rgba(5,93,255,0.2)',
                          border: '1px solid rgba(5,93,255,0.35)',
                          boxShadow: '0 0 12px rgba(5,93,255,0.25)',
                        }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right side — CTA + menu */}
            <div className="flex items-center gap-3">
              {/* Glass "Hire Me" button */}
              <a
                href="#contact"
                className="hidden md:inline-flex items-center gap-1.5 font-inter text-[9px] uppercase tracking-[0.2em] px-4 py-1.5 rounded-full transition-all duration-300 group"
                style={{
                  background: 'rgba(5,93,255,0.2)',
                  border: '1px solid rgba(5,93,255,0.4)',
                  color: 'rgba(255,255,255,0.85)',
                  boxShadow: '0 0 20px rgba(5,93,255,0.15), inset 0 1px 0 rgba(255,255,255,0.12)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(5,93,255,0.7)';
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(5,93,255,0.5), inset 0 1px 0 rgba(255,255,255,0.2)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(5,93,255,0.2)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(5,93,255,0.15), inset 0 1px 0 rgba(255,255,255,0.12)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
                }}
              >
                Hire Me
                <span className="material-symbols-outlined text-[12px] transform group-hover:translate-x-0.5 transition-transform">north_east</span>
              </a>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  background: menuOpen ? 'rgba(5,93,255,0.3)' : 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: '#fff',
                }}
                onClick={() => setMenuOpen(v => !v)}
                aria-label="Toggle menu"
              >
                <span className="material-symbols-outlined text-[16px]">{menuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu — glass drawer */}
      <div
        className="fixed inset-x-4 z-40 md:hidden transition-all duration-500 ease-out"
        style={{
          top: 80,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transform: menuOpen ? 'translateY(0) scale(1)' : 'translateY(-12px) scale(0.97)',
        }}
      >
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            ...glassBase,
            background: 'rgba(5, 8, 15, 0.80)',
            border: '1px solid rgba(255,255,255,0.10)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Top shimmer */}
          <div className="h-px mx-8" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.12), transparent)' }} />

          <div className="p-6 flex flex-col gap-1">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl font-inter text-[11px] uppercase tracking-[0.25em] text-stark-white/60 hover:text-stark-white transition-all duration-300 group"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
              >
                {label}
                <span className={clsx('material-symbols-outlined', 'text-[14px]', 'text-stark-white/20', 'group-hover:text-electric-blue', 'transition-colors')}>chevron_right</span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-3 font-inter text-[11px] uppercase tracking-[0.25em] text-stark-white px-6 py-3.5 rounded-2xl transition-all duration-300"
              style={{
                background: 'rgba(5,93,255,0.3)',
                border: '1px solid rgba(5,93,255,0.4)',
                boxShadow: '0 0 30px rgba(5,93,255,0.2)',
              }}
            >
              Hire Me
              <span className="material-symbols-outlined text-[14px]">north_east</span>
            </a>
          </div>
        </div>
      </div>

      {/* Overlay backdrop for mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
