import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { PLATFORMS } from '../data/tracks';

interface NavbarProps {
  currentRoute: string;
  onRouteChange: (route: string) => void;
}

export default function Navbar({ currentRoute, onRouteChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
      setScrolled(currentScroll > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'music', label: 'Music Catalog' },
    { id: 'about', label: 'About' },
    { id: 'connect', label: 'Connect' },
    { id: 'book', label: 'Book' },
  ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id === 'book') {
      if (currentRoute !== 'home') {
        onRouteChange('home');
        setTimeout(() => {
          document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onRouteChange(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 bg-[#0E0D0C]/95 backdrop-blur-md border-b ${scrolled ? 'border-[#32302F]' : 'border-transparent'}`}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <a 
          href="#/home" 
          onClick={(e) => handleNavClick('home', e)}
          className="font-display text-2xl sm:text-3xl font-800 tracking-wider text-[#F5F0ED] hover:text-[#E8A33D] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          LUHH SAVO
          <span className="text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-2 py-0.5 rounded border border-[#32302F] hidden sm:inline-block">
            US-75 N
          </span>
        </a>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.id;
            return (
              <a
                key={link.id}
                href={link.id === 'book' ? '#book' : `#/${link.id}`}
                onClick={(e) => handleNavClick(link.id, e)}
                className={`whitespace-nowrap shrink-0 transition-colors py-2 relative ${
                  isActive ? 'text-[#E8A33D] font-semibold' : 'text-[#CAC6C3] hover:text-[#F5F0ED]'
                }`}
              >
                {link.label}
                {isActive && link.id !== 'book' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E8A33D]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary Action Zone */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={PLATFORMS.bandlab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs font-mono font-medium text-[#0E0D0C] bg-[#E8A33D] hover:bg-[#d59333] rounded-[4px] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>BandLab Hub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#F5F0ED] hover:text-[#E8A33D] transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Scroll Progress Bar Under Nav */}
      <div className="h-[2px] bg-[#282523] w-full">
        <div 
          className="h-full bg-[#E8A33D] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-[#171514] border-b border-[#32302F] p-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-4 text-base font-medium">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.id === 'book' ? '#book' : `#/${link.id}`}
                onClick={(e) => handleNavClick(link.id, e)}
                className={`py-2 px-3 rounded-[4px] transition-colors ${
                  currentRoute === link.id ? 'bg-[#282523] text-[#E8A33D]' : 'text-[#CAC6C3] hover:text-[#F5F0ED]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-[#32302F]">
              <a
                href={PLATFORMS.bandlab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-xs font-mono font-medium text-[#0E0D0C] bg-[#E8A33D] hover:bg-[#d59333] rounded-[4px] transition-colors flex items-center justify-center gap-2"
              >
                <span>Open BandLab (@ngesavo)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
