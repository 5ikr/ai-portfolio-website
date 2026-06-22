import React, { useEffect, useRef } from 'react';

const ShaderAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Sync the WebGL drawing-buffer size with the CSS-driven layout size.
    function syncSize() {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    
    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
varying vec2 v_texCoord;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
    vec2 uv = v_texCoord;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;
    
    vec2 mouse = u_mouse / u_resolution;
    vec2 mouseP = mouse * 2.0 - 1.0;
    mouseP.x *= u_resolution.x / u_resolution.y;
    
    float dist = distance(p, mouseP);
    float strength = 0.4 / (dist + 0.5);
    
    // Distort UVs based on mouse distance and noise
    float noise = snoise(p * 1.2 + u_time * 0.1);
    vec2 distort = vec2(snoise(p + u_time * 0.05), snoise(p - u_time * 0.05)) * 0.1;
    distort += (p - mouseP) * strength * 0.1;
    
    float finalNoise = snoise((p + distort) * 0.8 + u_time * 0.05);
    finalNoise += 0.5 * snoise((p + distort) * 1.5 - u_time * 0.08);
    
    // Color palette from design system (Dark Mode)
    vec3 color1 = vec3(0.07, 0.08, 0.08); // Surface
    vec3 color2 = vec3(0.02, 0.02, 0.02); // Deep Black
    vec3 accent = vec3(0.02, 0.36, 1.0);  // Blue accent (#055dff)
    
    vec3 color = mix(color1, color2, finalNoise * 0.5 + 0.5);
    
    // Add a very subtle blue "glow" or highlights in the smoke
    float glow = smoothstep(0.4, 1.0, finalNoise);
    color = mix(color, accent * 0.15, glow * (1.0 - smoothstep(0.0, 1.2, dist)));
    
    gl_FragColor = vec4(color, 1.0);
}`;

    function cs(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    
    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;

    function render(t) {
      if (typeof ResizeObserver === 'undefined') syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="w-full h-full object-cover block" style={{ display: 'block' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }}></canvas>
    </div>
  );
};

const Hero = () => {
  const sectionRef = React.useRef(null);
  const [mouse, setMouse] = React.useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const px = (mouse.x - 0.5) * 30;
  const py = (mouse.y - 0.5) * 30;

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[150vh] flex items-start pt-32 px-margin-mobile md:px-margin-desktop w-full overflow-hidden bg-deep-black"
    >
      {/* WebGL Shader background */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <ShaderAnimation />
      </div>

      {/* Extra ambient glow layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(5,93,255,0.6), transparent 70%)',
            transform: `translate(${px * 0.5}px, ${py * 0.5}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(100,50,255,0.8), transparent 70%)',
            transform: `translate(${-px * 0.3}px, ${-py * 0.3}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
      </div>

      {/* ── Floating glass stat chips — top right ── */}
      <div className="absolute top-36 right-8 md:right-16 z-20 flex flex-col gap-3 hidden md:flex">
        {[
          { label: 'Projects', value: '80+' },
          { label: 'Experience', value: '5 yrs' },
          { label: 'Clients', value: '30+' },
        ].map((stat, i) => (
          <div key={i}
            className="flex items-center gap-4 px-5 py-3 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.10)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              transform: `translateX(${px * 0.06 * (i + 1)}px) translateY(${py * 0.04 * (i + 1)}px)`,
              transition: 'transform 0.4s ease-out',
              transitionDelay: `${i * 40}ms`,
            }}
          >
            <span className="font-['Outfit'] font-black text-[24px] text-stark-white leading-none">{stat.value}</span>
            <span className="font-['Inter'] text-[10px] uppercase tracking-[0.25em] text-stark-white/50">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── Floating glass card — bottom right ── */}
      <div
        className="absolute bottom-40 right-8 md:right-16 z-20 w-56 hidden md:block"
        style={{
          transform: `translateX(${-px * 0.05}px) translateY(${-py * 0.04}px)`,
          transition: 'transform 0.5s ease-out',
        }}
      >
        <div className="rounded-3xl p-5 overflow-hidden relative"
          style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
          }}
        >
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle at 50% 0%, rgba(5,93,255,0.15), transparent 60%)' }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-['Inter'] text-[9px] uppercase tracking-[0.25em] text-stark-white/50">Available Now</span>
            </div>
            <p className="font-['Outfit'] font-black text-[16px] text-stark-white leading-tight mb-1">Open for Projects</p>
            <p className="font-['Inter'] text-[11px] text-stark-white/40 leading-relaxed">Let's build something remarkable together.</p>
          </div>
        </div>
      </div>

      {/* ── Main content glass panel ── */}
      <div className="relative z-10 w-full max-w-container-max mx-auto">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-10"
          style={{
            background: 'rgba(5,93,255,0.12)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(5,93,255,0.3)',
            boxShadow: '0 4px 20px rgba(5,93,255,0.15)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
          <span className="font-['Inter'] text-[11px] uppercase tracking-[0.25em] text-electric-blue">Available for hire · 2024</span>
        </div>

        {/* Headline */}
        <h1 className="font-['Outfit'] text-[64px] md:text-[100px] lg:text-[118px] font-black text-stark-white mb-8 leading-[0.95] tracking-tighter"
          style={{
            transform: `perspective(1200px) rotateX(${(mouse.y - 0.5) * -2}deg) rotateY(${(mouse.x - 0.5) * 2}deg)`,
            transition: 'transform 0.3s ease-out',
            textShadow: '0 0 80px rgba(5,93,255,0.15)',
          }}
        >
          Magnetic design <br className="hidden md:block" />
          for ambitious <br className="hidden md:block" />
          <span className="text-electric-blue" style={{ textShadow: '0 0 60px rgba(5,93,255,0.5)' }}>brands.</span>
        </h1>

        {/* Glass body panel */}
        <div
          className="max-w-2xl mb-12 p-8 rounded-3xl"
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            transform: `translateX(${px * 0.02}px) translateY(${py * 0.02}px)`,
            transition: 'transform 0.4s ease-out',
          }}
        >
          <p className="font-['Inter'] text-[17px] md:text-[19px] font-light text-stark-white/75 leading-relaxed tracking-wide">
            I am a multidisciplinary designer focused on creating high-contrast, editorial web experiences that prioritize{' '}
            <span className="text-stark-white font-normal">typography, whitespace, and structural integrity.</span>
          </p>
        </div>

        {/* Glass CTA buttons */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#work"
            className="relative inline-flex items-center gap-4 font-['Inter'] text-[13px] font-medium uppercase tracking-[0.2em] px-8 py-4 rounded-full overflow-hidden group transition-all duration-300"
            style={{
              background: 'rgba(5,93,255,0.85)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(5,93,255,0.5)',
              boxShadow: '0 8px 32px rgba(5,93,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
              color: '#fff',
            }}
          >
            <span className="relative z-10 flex items-center gap-4">
              View My Work
              <span className="material-symbols-outlined text-[18px] transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </span>
            {/* Shimmer sweep */}
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)' }}
            />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-4 font-['Inter'] text-[13px] font-medium uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(5,93,255,0.5)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
          >
            Let's Talk
          </a>
        </div>

        {/* Scroll indicator glass pill */}
        <div className="mt-10 mb-10 inline-flex items-center gap-3 px-4 py-2 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <div className="w-5 h-8 rounded-full border border-stark-white/20 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-stark-white/40" style={{ animation: 'scrollDot 1.8s ease-in-out infinite' }} />
          </div>
          <span className="font-['Inter'] text-[10px] uppercase tracking-[0.3em] text-stark-white/30">Scroll to explore</span>
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
      `}</style>
    </section>
  );
};

export default Hero;

