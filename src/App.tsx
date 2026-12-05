/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Music from './pages/Music';
import About from './pages/About';
import Connect from './pages/Connect';
import { gsap } from 'gsap';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['home', 'music', 'about', 'connect'].includes(hash)) {
        setCurrentRoute(hash);
      } else if (!hash) {
        setCurrentRoute('home');
      }
    };

    // Initial check
    if (window.location.hash) {
      handleHashChange();
    } else {
      window.location.hash = '#/home';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mainRef.current && !reduceMotion) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const onRouteChange = (route: string) => {
    setCurrentRoute(route);
    window.location.hash = `#/${route}`;
  };

  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return <Home onRouteChange={onRouteChange} />;
      case 'music':
        return <Music />;
      case 'about':
        return <About />;
      case 'connect':
        return <Connect />;
      default:
        return <Home onRouteChange={onRouteChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0D0C] text-[#F5F0ED] flex flex-col font-sans selection:bg-[#E8A33D] selection:text-[#0E0D0C]">
      <Navbar currentRoute={currentRoute} onRouteChange={onRouteChange} />
      <main ref={mainRef} className="flex-grow">
        {renderPage()}
      </main>
      <Footer onRouteChange={onRouteChange} />
    </div>
  );
}
