import { useEffect, useRef } from 'react';
import { TRACKS, PLATFORMS } from '../data/tracks';
import TrackCard from '../components/TrackCard';
import { Play, ExternalLink, Shield, Radio, Flame, Heart, Compass, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HomeProps {
  onRouteChange: (route: string) => void;
}

export default function Home({ onRouteChange }: HomeProps) {
  const newestTracks = TRACKS.slice(0, 5);
  const featuredSweater = TRACKS.find(t => t.title === 'Sweater weather') || TRACKS[0];
  const featuredStars = TRACKS.find(t => t.title === 'Stars') || TRACKS[1];
  const heroRef = useRef<HTMLDivElement>(null);
  const marqueeTitles = TRACKS.map(t => t.title);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      // Hero headline float
      gsap.to('.hero-headline', {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // SVG US-75 path draw animation
      const path = document.querySelector('.us-75-path') as SVGPathElement;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: path,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        });
      }

      // Scroll reveals for sections
      gsap.utils.toArray('.reveal-section').forEach((sec: any) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="space-y-24 pb-24">
      {/* SECTION 1: Hero */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 max-w-[1280px] mx-auto overflow-hidden">
        {/* Pulsing Amber Streetlight Glow */}
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E8A33D]/15 rounded-full blur-[140px] pointer-events-none animate-pulse duration-3000" />

        <div className="absolute top-10 right-10 opacity-10 pointer-events-none hidden lg:block">
          <div className="w-64 h-64 border-4 border-[#E8A33D] rounded-full flex items-center justify-center">
            <Shield className="w-32 h-32 text-[#E8A33D]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs px-3 py-1 rounded-[4px] font-bold tracking-wider flex items-center gap-1.5 shadow-[0_0_20px_rgba(232,163,61,0.4)]">
                <Shield className="w-3.5 h-3.5" />
                US-75 NORTH DALLAS
              </span>
              <span className="text-[#CAC6C3] text-xs font-mono">
                Active since Apr 2022
              </span>
            </div>

            <h1 className="hero-headline font-display text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tight text-[#F5F0ED] uppercase leading-none drop-shadow-[0_0_35px_rgba(232,163,61,0.25)]">
              LUHH SAVO
            </h1>

            <p className="font-mono text-sm sm:text-base text-[#E8A33D] tracking-wider uppercase">
              DALLAS, TX / VOCALIST - SONGWRITER / HIP HOP
            </p>

            <blockquote className="border-l-2 border-[#E8A33D] pl-4 my-4 italic text-lg sm:text-xl text-[#F5F0ED] max-w-2xl font-serif">
              &ldquo;Mind of a hustler | heart if a thug&rdquo;
            </blockquote>

            {/* Animated Equalizer Bar Visual in Hero */}
            <div className="flex items-end gap-1 h-14 py-2 px-4 bg-[#171514]/90 border border-[#32302F] rounded-[8px] backdrop-blur-md w-fit shadow-xl">
              {Array.from({ length: 22 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-[#6E1423] via-[#E8A33D] to-[#F5F0ED] rounded-full"
                  style={{
                    animation: `equalizer ${0.6 + (i % 6) * 0.25}s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.05}s`,
                    height: `${25 + (i * 11) % 70}%`
                  }}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={PLATFORMS.bandlab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-sm rounded-[4px] transition-colors flex items-center gap-2 shadow-[0_0_25px_rgba(232,163,61,0.4)]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Listen on BandLab</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => onRouteChange('music')}
                className="px-6 py-3.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-sm rounded-[4px] transition-colors flex items-center gap-2"
              >
                <span>Explore 50 Tracks Catalog</span>
                <ArrowRight className="w-4 h-4 text-[#E8A33D]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E8A33D]/10 blur-2xl pointer-events-none" />
              <h3 className="font-display text-xl font-700 text-[#F5F0ED] uppercase tracking-wider border-b border-[#32302F] pb-3 flex items-center justify-between relative z-10">
                <span>Verified Stats</span>
                <Radio className="w-4 h-4 text-[#E8A33D] animate-pulse" />
              </h3>

              <div className="space-y-4 font-mono relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[#CAC6C3] text-sm">BandLab Followers</span>
                  <span className="text-2xl font-bold text-[#E8A33D]">128</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#CAC6C3] text-sm">Catalog Tracks</span>
                  <span className="text-2xl font-bold text-[#F5F0ED]">50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#CAC6C3] text-sm">Primary Hub Since</span>
                  <span className="text-sm font-bold text-[#F5F0ED]">Apr 2022</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#32302F] text-xs text-[#CAC6C3] relative z-10">
                Official BandLab Handle: <span className="text-[#E8A33D] font-mono">@ngesavo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker Strip across Hero / Home */}
      <div className="w-full bg-[#171514] border-y border-[#32302F] overflow-hidden py-3 shadow-inner">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-[#E8A33D]">
          {[...marqueeTitles, ...marqueeTitles].map((title, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span>{title}</span>
              <span className="text-[#6E1423]">&bull;</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Newest Music */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#32302F]">
          <div>
            <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Latest Releases</span>
            <h2 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED] tracking-wide">
              Newest Additions
            </h2>
          </div>
          <button
            onClick={() => onRouteChange('music')}
            className="text-xs font-mono text-[#CAC6C3] hover:text-[#E8A33D] transition-colors flex items-center gap-1"
          >
            <span>View All 50 Tracks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TrackCard track={featuredSweater} priority />
          <TrackCard track={featuredStars} priority />
        </div>
      </section>

      {/* SECTION 3: Top Track Spotlight */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 lg:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#E8A33D]/5 pointer-events-none blur-3xl" />
          
          <div className="max-w-2xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E8A33D]/10 text-[#E8A33D] px-3 py-1 rounded-[4px] border border-[#E8A33D]/30 text-xs font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Top Track Spotlight</span>
            </div>

            <h3 className="font-display text-4xl sm:text-5xl font-800 text-[#F5F0ED]">
              {featuredSweater.title}
            </h3>

            <p className="text-[#CAC6C3] text-base leading-relaxed">
              Released on {featuredSweater.date}, <span className="text-[#F5F0ED] font-semibold">{featuredSweater.title}</span> stands as a milestone release with <span className="text-[#E8A33D] font-mono font-bold">{featuredSweater.playsStr}</span> plays on BandLab. Recorded and produced in Dallas, TX.
            </p>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#CAC6C3]">
              <div>Duration: <span className="text-[#F5F0ED]">{featuredSweater.duration}</span></div>
              <div>·</div>
              <div>Revision ID: <span className="text-[#E8A33D]">{featuredSweater.revisionId.slice(0, 8)}...</span></div>
            </div>

            <div className="pt-2">
              <a
                href={`https://www.bandlab.com/track/${featuredSweater.revisionId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-xs rounded-[4px] transition-colors shadow-lg"
              >
                <span>Play on BandLab</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 75 North After Dark with animated route line */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F]">
              <Compass className="w-3.5 h-3.5" />
              <span>Dallas Roots & Highway Culture</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED]">
              75 North After Dark
            </h3>

            {/* Animated US-75 Route Line */}
            <div className="relative h-10 flex items-center">
              <svg className="w-full h-8 overflow-visible" viewBox="0 0 600 40">
                <path 
                  d="M 10 20 Q 150 2, 300 20 T 590 20" 
                  fill="none" 
                  stroke="#32302F" 
                  strokeWidth="3" 
                />
                <path 
                  d="M 10 20 Q 150 2, 300 20 T 590 20" 
                  fill="none" 
                  stroke="#E8A33D" 
                  strokeWidth="3" 
                  className="us-75-path"
                />
              </svg>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#E8A33D] text-[#0E0D0C] font-mono text-[10px] px-2 py-0.5 rounded font-bold shadow">
                US-75 N
              </div>
            </div>

            <p className="text-[#CAC6C3] text-base leading-relaxed">
              Rooted in Dallas, Texas, Luhh Savo’s sound carries the late-night ambient energy of US-75 North. Night drives, studio sessions, and unfiltered street narratives shape every bar. Features collaborative synergy like <span className="text-[#F5F0ED] font-semibold">&ldquo;75 North Flo&rdquo; (feat. KTM Sauce God)</span>.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onRouteChange('about')}
                className="text-xs font-mono text-[#E8A33D] hover:underline flex items-center gap-1 font-bold"
              >
                <span>Read Full Dallas Story in About</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#121110] border border-[#32302F] rounded-[6px] p-6 text-center space-y-4 shadow-xl">
            <div className="w-16 h-16 bg-[#E8A33D]/10 border border-[#E8A33D]/30 rounded-full flex items-center justify-center mx-auto text-[#E8A33D] shadow-[0_0_20px_rgba(232,163,61,0.2)]">
              <Shield className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-700 text-[#F5F0ED]">US-75 North</h4>
            <p className="text-xs text-[#CAC6C3] font-mono">
              The artery of Dallas night-life and late-night studio sessions.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Dual Themes */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider">Aesthetic Duality</span>
          <h2 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED]">
            Mind & Heart
          </h2>
          <p className="text-sm text-[#CAC6C3]">
            Balancing unrelenting ambition with intimate melodic vulnerability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Hustle / Ambition */}
          <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-6 hover:border-[#E8A33D]/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[4px] bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center text-[#E8A33D]">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#E8A33D] uppercase">Ambition</span>
                <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Mind of a Hustler</h3>
              </div>
            </div>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              Uncompromising work ethic, 50 catalog tracks, relentless studio output, and sharp hip-hop lyricism from Dallas, TX.
            </p>
          </div>

          {/* Romance / Burgundy (#6E1423) */}
          <div className="bg-[#171514] border border-[#6E1423]/50 rounded-[8px] p-8 space-y-6 relative overflow-hidden hover:border-[#6E1423] transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6E1423]/20 blur-2xl pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[4px] bg-[#6E1423]/30 border border-[#6E1423] flex items-center justify-center text-[#F5F0ED]">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#E8A33D] uppercase">Melodic Vulnerability</span>
                <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Heart if a Thug</h3>
              </div>
            </div>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              Deep emotional resonance and late-night romance tracks exploring love, loyalty, and heartbreak.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs font-mono bg-[#1D1B1A] border border-[#32302F] px-3 py-1 rounded-[4px] text-[#CAC6C3]">Romantic homicide</span>
              <span className="text-xs font-mono bg-[#1D1B1A] border border-[#32302F] px-3 py-1 rounded-[4px] text-[#CAC6C3]">My girl nge savo</span>
              <span className="text-xs font-mono bg-[#1D1B1A] border border-[#32302F] px-3 py-1 rounded-[4px] text-[#CAC6C3]">Leave em lonely</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Latest Tracks Strip */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#32302F]">
          <div>
            <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Recent Catalog</span>
            <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Latest 5 Tracks</h2>
          </div>
          <button
            onClick={() => onRouteChange('music')}
            className="text-xs font-mono text-[#E8A33D] hover:underline"
          >
            View All 50 Tracks &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newestTracks.map((track) => (
            <TrackCard key={track.revisionId} track={track} />
          ))}
        </div>
      </section>

      {/* SECTION 7: Platforms Strip */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 text-center space-y-6 shadow-xl">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block">Official Hubs</span>
          <h3 className="font-display text-3xl font-800 text-[#F5F0ED]">Connect Across Platforms</h3>
          <p className="text-sm text-[#CAC6C3] max-w-xl mx-auto">
            Primary hub on BandLab with 128 followers and 50 tracks. Also streaming on Spotify and Apple Music, with video presence on TikTok.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href={PLATFORMS.bandlab.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] hover:bg-[#d59333] transition-colors"
            >
              BandLab (@ngesavo)
            </a>
            <a
              href={PLATFORMS.spotify.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#1D1B1A] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] hover:bg-[#282523] transition-colors"
            >
              Spotify
            </a>
            <a
              href={PLATFORMS.appleMusic.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#1D1B1A] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] hover:bg-[#282523] transition-colors"
            >
              Apple Music
            </a>
            <a
              href={PLATFORMS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#1D1B1A] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] hover:bg-[#282523] transition-colors"
            >
              TikTok (@ngesavo)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
