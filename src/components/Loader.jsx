import React from 'react';

const Loader = ({ progress }) => (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07090E]/95 backdrop-blur-2xl text-stark-white">
    <div className="relative flex min-h-[540px] w-full max-w-5xl flex-col items-center justify-center gap-12 overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute -left-24 top-10 h-52 w-52 rounded-full bg-electric-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-16 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

      <div className="relative flex h-[300px] w-[300px] items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-electric-blue/10 blur-sm" />
        <div className="absolute inset-0 rounded-full border border-electric-blue/20 opacity-40 animate-ring-spin" />
        <div className="absolute inset-6 rounded-full border border-electric-blue/25 opacity-60 animate-ring-spin-reverse" />
        <div className="absolute inset-10 rounded-full border border-electric-blue/30 border-dashed opacity-50 animate-ring-spin-fast" />
        <div className="absolute inset-21 flex h-[128px] w-[128px] items-center justify-center rounded-full bg-deep-black/95 ring-1 ring-electric-blue/20 shadow-[0_0_80px_rgba(5,93,255,0.25)]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-electric-blue/20 via-[#09122d]/70 to-[#07090E]/80 p-4">
            <img src="/logo.png" alt="Studio MNML logo" className="h-full w-full object-contain" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-3xl space-y-5 text-center">
        <p className="text-sm uppercase tracking-[0.45em] text-electric-blue/70">Preparing your digital studio</p>
        <div className="text-6xl font-display-2xl font-semibold tracking-[-0.05em] text-stark-white">
          {progress}%
        </div>

        <div className="mx-auto w-full rounded-full border border-electric-blue/15 bg-white/5 px-0.5 py-0.5">
          <div
            className="h-3 rounded-full bg-electric-blue transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="max-w-2xl text-xs uppercase tracking-[0.28em] text-stark-white/50">
            Welcome to our world!
        </p>
      </div>
    </div>
  </div>
);

export default Loader;
