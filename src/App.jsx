import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import LoaderAlt from './components/LoaderAlt';

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [variant] = useState(() => (Math.random() < 0.5 ? 'alt' : 'default'));

  useEffect(() => {
    const duration = 3600;
    const startTime = performance.now();
    let rafId;
    let finished = false;

    const updateProgress = (timestamp) => {
      const elapsed = Math.min(timestamp - startTime, duration);
      setProgress(Math.min(100, Math.round((elapsed / duration) * 100)));
      if (elapsed < duration) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      const elapsed = performance.now() - startTime;
      const wait = Math.max(0, duration - elapsed);
      setTimeout(() => {
        setProgress(100);
        setLoading(false);
      }, wait);
    };

    rafId = requestAnimationFrame(updateProgress);
    window.addEventListener('load', finishLoading);

    if (document.readyState === 'complete') {
      finishLoading();
    }

    const fallback = setTimeout(finishLoading, duration);

    return () => {
      window.removeEventListener('load', finishLoading);
      cancelAnimationFrame(rafId);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      {loading && (variant === 'alt' ? <LoaderAlt progress={progress} /> : <Loader progress={progress} />)}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
