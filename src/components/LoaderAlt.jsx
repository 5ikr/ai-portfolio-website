import React from 'react';

const LoaderAlt = ({ progress = 0 }) => (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-deep-black/95 backdrop-blur-xl text-stark-white">
    <div className="flex w-full max-w-4xl flex-col items-center gap-8 px-6 py-10">
      <div className="relative flex items-center justify-center">
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-10 rounded-md bg-electric-blue/80 alt-block"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      </div>

      <div className="w-full max-w-2xl text-center">
        <p className="mb-2 text-sm uppercase tracking-[0.35em] text-electric-blue/70">Booting the studio</p>
        <div className="text-5xl font-semibold text-stark-white">{progress}%</div>

        <div className="mx-auto mt-6 h-3 w-full rounded-full bg-white/6 overflow-hidden">
          <div
            className="h-full rounded-full bg-electric-blue transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-4 text-xs uppercase tracking-[0.28em] text-stark-white/40">
          Minimal blocks animating in sequence for a different vibe.
        </p>
      </div>
    </div>
  </div>
);

export default LoaderAlt;
