import { useEffect, useRef, useState } from 'react';
import { Shield, Mic, PenTool, Calendar, Award, Radio } from 'lucide-react';
import { PLATFORMS, ARTIST_PROFILE_AVATAR, STARS_COVER_URL } from '../data/tracks';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const [avatarSrc, setAvatarSrc] = useState(ARTIST_PROFILE_AVATAR);
  const [avatarErrorStep, setAvatarErrorStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      // Timeline items sliding alternately
      gsap.utils.toArray('.timeline-item').forEach((item: any, i) => {
        const direction = i % 2 === 0 ? -50 : 50;
        gsap.fromTo(
          item,
          { opacity: 0, x: direction, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // General sections
      gsap.utils.toArray('.reveal-section').forEach((sec: any) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const handleAvatarError = () => {
    if (avatarErrorStep === 0) {
      setAvatarErrorStep(1);
      setAvatarSrc(STARS_COVER_URL);
    } else {
      setAvatarErrorStep(2);
    }
  };

  return (
    <div ref={aboutRef} className="space-y-24 pb-24 max-w-[1280px] mx-auto px-4 sm:px-6 pt-12">
      {/* SECTION 1: Profile Hero */}
      <section className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12 shadow-2xl">
        <div className="lg:col-span-5 aspect-square bg-[#1D1B1A] border border-[#32302F] rounded-[8px] flex flex-col items-center justify-center relative overflow-hidden group">
          {avatarErrorStep < 2 ? (
            <img
              src={avatarSrc}
              alt="Luhh Savo Portrait"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={handleAvatarError}
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
          <div className="relative z-10 space-y-2 p-6 text-center mt-auto">
            <h2 className="font-display text-4xl font-800 text-[#F5F0ED] tracking-wide">LUHH SAVO</h2>
            <p className="font-mono text-xs text-[#E8A33D]">Dallas, TX &middot; Vocalist</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F]">
            <Shield className="w-3.5 h-3.5" />
            <span>Artist Profile & Bio</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-800 text-[#F5F0ED] tracking-wide">
            Dallas Hip-Hop Vocalist & Songwriter
          </h1>

          <p className="text-[#CAC6C3] text-base leading-relaxed">
            Hip-hop vocalist and songwriter from Dallas, Texas. Active on BandLab (<span className="text-[#E8A33D] font-mono">@ngesavo</span>) since April 2022 with a continuous catalog of 50 verified tracks.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 font-mono">
            <div className="bg-[#1D1B1A] border border-[#32302F] p-4 rounded-[6px] text-center shadow-lg">
              <span className="text-xl sm:text-2xl font-bold text-[#E8A33D] block">128</span>
              <span className="text-xs text-[#CAC6C3]">Followers</span>
            </div>
            <div className="bg-[#1D1B1A] border border-[#32302F] p-4 rounded-[6px] text-center shadow-lg">
              <span className="text-xl sm:text-2xl font-bold text-[#F5F0ED] block">50</span>
              <span className="text-xs text-[#CAC6C3]">Tracks</span>
            </div>
            <div className="bg-[#1D1B1A] border border-[#32302F] p-4 rounded-[6px] text-center shadow-lg">
              <span className="text-sm sm:text-base font-bold text-[#F5F0ED] block">Apr 2022</span>
              <span className="text-xs text-[#CAC6C3]">Active Since</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Disciplines */}
      <section className="reveal-section space-y-6">
        <div className="border-b border-[#32302F] pb-4">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Craft & Roles</span>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Core Disciplines</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-4 hover:border-[#E8A33D]/50 transition-colors">
            <div className="w-12 h-12 rounded-[6px] bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center text-[#E8A33D]">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Vocalist</h3>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              Delivering versatile hip-hop delivery, atmospheric melodic runs, and gritty street cadences recorded directly in Dallas, TX.
            </p>
          </div>

          <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-4 hover:border-[#E8A33D]/50 transition-colors">
            <div className="w-12 h-12 rounded-[6px] bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center text-[#E8A33D]">
              <PenTool className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Songwriter</h3>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              Penning authentic narratives spanning ambition, late-night hustle, and vulnerable emotional storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Dallas Roots & 75 North */}
      <section className="reveal-section bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F]">
            <Shield className="w-3.5 h-3.5" />
            <span>US-75 North Highway Motif</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED]">
            Dallas Roots & 75 North
          </h3>

          <p className="text-[#CAC6C3] text-base leading-relaxed">
            Operating out of Dallas, TX, the local highway architecture and nocturnal city lights define the mood of Luhh Savo's music. Tracks like <span className="text-[#F5F0ED] font-semibold">&ldquo;75 North Flo&rdquo;</span> capture the essence of late-night transit through North Dallas.
          </p>
        </div>

        <div className="lg:col-span-4 bg-[#121110] border border-[#32302F] rounded-[6px] p-8 text-center space-y-3">
          <div className="w-20 h-20 rounded-full bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center mx-auto text-[#E8A33D]">
            <Shield className="w-10 h-10" />
          </div>
          <span className="font-display text-2xl font-700 text-[#F5F0ED] block">US-75 N</span>
          <span className="text-xs font-mono text-[#CAC6C3] block">Dallas, TX Landmark</span>
        </div>
      </section>

      {/* SECTION 4: Catalog Timeline */}
      <section className="reveal-section space-y-6">
        <div className="border-b border-[#32302F] pb-4">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Chronology</span>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Catalog Timeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="timeline-item bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-[#E8A33D] font-mono text-xs">
              <Calendar className="w-4 h-4" />
              <span>29 April 2022</span>
            </div>
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">First Track</h4>
            <p className="text-sm text-[#CAC6C3]">
              &ldquo;Moah\hoat&rdquo; released on BandLab, marking the official beginning of the catalog.
            </p>
          </div>

          <div className="timeline-item bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-[#E8A33D] font-mono text-xs">
              <Calendar className="w-4 h-4" />
              <span>Apr 2022 – Nov 2026</span>
            </div>
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">50 Verified Tracks</h4>
            <p className="text-sm text-[#CAC6C3]">
              Consistent studio output spanning across multiple collaborative projects and solo singles.
            </p>
          </div>

          <div className="timeline-item bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-[#E8A33D] font-mono text-xs">
              <Calendar className="w-4 h-4" />
              <span>2026 Releases</span>
            </div>
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">Newest Additions</h4>
            <p className="text-sm text-[#CAC6C3]">
              &ldquo;Sweater weather&rdquo; (24 Nov 2026) and &ldquo;Stars&rdquo; (22 Jul 2026) leading the latest era.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Collaborators */}
      <section className="reveal-section bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[4px] bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center text-[#E8A33D]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-[#E8A33D] uppercase">Synergy</span>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Key Collaborations</h3>
          </div>
        </div>

        <p className="text-sm text-[#CAC6C3] leading-relaxed">
          Luhh Savo frequently collaborates with premier BandLab producers and vocalists, most notably <span className="text-[#F5F0ED] font-semibold">KTM Sauce God</span> (6 tracks), <span className="text-[#F5F0ED] font-semibold">FMSONNY</span> (2 tracks), <span className="text-[#F5F0ED] font-semibold">Cameron Arthur</span> (2 tracks), and <span className="text-[#F5F0ED] font-semibold">PapaFrost</span> (2 tracks).
        </p>

        <div className="pt-2">
          <a
            href={PLATFORMS.bandlab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D1B1A] border border-[#32302F] text-[#F5F0ED] hover:text-[#E8A33D] font-mono text-xs rounded-[4px] transition-colors"
          >
            <span>View All Collaborations on BandLab</span>
          </a>
        </div>
      </section>

      {/* SECTION 6: In His Own Words */}
      <section className="reveal-section bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 lg:p-12 text-center space-y-6 shadow-2xl">
        <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block">Artist Philosophy</span>
        <blockquote className="font-display text-3xl sm:text-5xl font-700 text-[#F5F0ED] max-w-3xl mx-auto italic">
          &ldquo;Mind of a hustler | heart if a thug&rdquo;
        </blockquote>
        <p className="text-xs font-mono text-[#CAC6C3]">
          &mdash; Luhh Savo, Dallas, TX
        </p>
      </section>
    </div>
  );
}
