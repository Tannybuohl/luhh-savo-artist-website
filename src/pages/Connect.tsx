import { useEffect, useRef } from 'react';
import { PLATFORMS, TRACKS } from '../data/tracks';
import { ExternalLink, MessageSquare, Shield, HelpCircle, Music, Radio } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Connect() {
  const connectRef = useRef<HTMLDivElement>(null);
  const sweater = TRACKS.find(t => t.title === 'Sweater weather') || TRACKS[0];
  const stars = TRACKS.find(t => t.title === 'Stars') || TRACKS[1];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      gsap.utils.toArray('.connect-card').forEach((card: any, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: (i % 3) * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, connectRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={connectRef} className="space-y-24 pb-24 max-w-[1280px] mx-auto px-4 sm:px-6 pt-12">
      {/* SECTION 1: Header */}
      <section className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12 space-y-4 text-center shadow-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F] mx-auto">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Official Communication Hub</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-800 text-[#F5F0ED] tracking-wide">
          CONNECT WITH LUHH SAVO
        </h1>
        <p className="text-sm sm:text-base text-[#CAC6C3] max-w-xl mx-auto">
          Connect across verified artist hubs in Dallas, TX. Primary communication strictly via BandLab DM.
        </p>
      </section>

      {/* SECTION 2: Verified Platforms */}
      <section className="space-y-6">
        <div className="border-b border-[#32302F] pb-4">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Official Networks</span>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Verified Platforms</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* BandLab */}
          <div className="connect-card bg-[#171514] border border-[#E8A33D]/50 rounded-[8px] p-6 space-y-4 shadow-xl hover:border-[#E8A33D] transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono bg-[#E8A33D]/10 text-[#E8A33D] px-2.5 py-1 rounded-[4px] border border-[#E8A33D]/30">Primary Hub</span>
              <Music className="w-5 h-5 text-[#E8A33D]" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">BandLab</h3>
            <p className="text-xs font-mono text-[#CAC6C3]">Handle: <span className="text-[#E8A33D]">{PLATFORMS.bandlab.handle}</span></p>
            <p className="text-sm text-[#CAC6C3]">
              {PLATFORMS.bandlab.followers} followers &middot; Active since {PLATFORMS.bandlab.since} &middot; 50 tracks catalog.
            </p>
            <a
              href={PLATFORMS.bandlab.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] transition-colors flex items-center justify-center gap-2 shadow"
            >
              <span>Visit BandLab Hub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Spotify */}
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-4 shadow-xl hover:border-[#E8A33D]/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#CAC6C3] bg-[#1D1B1A] px-2.5 py-1 rounded-[4px]">Streaming</span>
              <ExternalLink className="w-4 h-4 text-[#CAC6C3]" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Spotify</h3>
            <p className="text-xs font-mono text-[#CAC6C3]">Listed as: <span className="text-[#F5F0ED]">Nge savo</span></p>
            <p className="text-sm text-[#CAC6C3]">
              Official Spotify artist profile streaming select releases.
            </p>
            <a
              href={PLATFORMS.spotify.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] transition-colors flex items-center justify-center gap-2"
            >
              <span>Open Spotify Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Apple Music */}
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-4 shadow-xl hover:border-[#E8A33D]/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#CAC6C3] bg-[#1D1B1A] px-2.5 py-1 rounded-[4px]">Streaming</span>
              <ExternalLink className="w-4 h-4 text-[#CAC6C3]" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Apple Music</h3>
            <p className="text-xs font-mono text-[#CAC6C3]">Listed as: <span className="text-[#F5F0ED]">Luhh Savo</span></p>
            <p className="text-sm text-[#CAC6C3]">
              Official Apple Music artist catalog.
            </p>
            <a
              href={PLATFORMS.appleMusic.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] transition-colors flex items-center justify-center gap-2"
            >
              <span>Open Apple Music</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* TikTok */}
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-4 shadow-xl hover:border-[#E8A33D]/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#CAC6C3] bg-[#1D1B1A] px-2.5 py-1 rounded-[4px]">Social</span>
              <ExternalLink className="w-4 h-4 text-[#CAC6C3]" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">TikTok</h3>
            <p className="text-xs font-mono text-[#CAC6C3]">Handle: <span className="text-[#E8A33D]">{PLATFORMS.tiktok.handle}</span> (Nickname: Ken)</p>
            <p className="text-sm text-[#CAC6C3]">
              {PLATFORMS.tiktok.followers} followers &middot; {PLATFORMS.tiktok.videos} videos.
            </p>
            <a
              href={PLATFORMS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] transition-colors flex items-center justify-center gap-2"
            >
              <span>Open TikTok</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Instagram */}
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-4 shadow-xl hover:border-[#E8A33D]/50 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#CAC6C3] bg-[#1D1B1A] px-2.5 py-1 rounded-[4px]">Social</span>
              <ExternalLink className="w-4 h-4 text-[#CAC6C3]" />
            </div>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Instagram</h3>
            <p className="text-xs font-mono text-[#CAC6C3]">Handle: <span className="text-[#E8A33D]">{PLATFORMS.instagram.handle}</span></p>
            <p className="text-sm text-[#CAC6C3]">
              Official Instagram handle (handle only, no counts).
            </p>
            <a
              href={PLATFORMS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-xs rounded-[4px] transition-colors flex items-center justify-center gap-2"
            >
              <span>Open Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: Direct Contact Policy */}
      <section className="connect-card bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 lg:p-12 space-y-6 text-center shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center mx-auto text-[#E8A33D]">
          <MessageSquare className="w-6 h-6" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED]">Direct Contact Policy</h2>
        <p className="text-sm sm:text-base text-[#CAC6C3] max-w-2xl mx-auto leading-relaxed">
          Reach him via BandLab DM - no public email address and no phone number is published.
        </p>
        <div className="pt-2">
          <a
            href={PLATFORMS.bandlab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] transition-colors inline-flex items-center gap-2 shadow-lg"
          >
            <span>Message on BandLab (@ngesavo)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* SECTION 4: Latest Songs Featured */}
      <section className="space-y-6">
        <div className="border-b border-[#32302F] pb-4">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Direct Listen</span>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Latest Songs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 flex items-center justify-between shadow-xl">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#E8A33D]">Released {sweater.date}</span>
              <h4 className="font-display text-xl font-700 text-[#F5F0ED]">{sweater.title}</h4>
              <p className="text-xs font-mono text-[#CAC6C3]">{sweater.playsStr} plays &middot; {sweater.duration}</p>
            </div>
            <a
              href={`https://www.bandlab.com/track/${sweater.revisionId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] hover:bg-[#d59333] transition-colors"
            >
              Listen &rarr;
            </a>
          </div>

          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 flex items-center justify-between shadow-xl">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#E8A33D]">Released {stars.date}</span>
              <h4 className="font-display text-xl font-700 text-[#F5F0ED]">{stars.title} (ft. {stars.collaborator})</h4>
              <p className="text-xs font-mono text-[#CAC6C3]">{stars.playsStr} plays &middot; {stars.duration}</p>
            </div>
            <a
              href={`https://www.bandlab.com/track/${stars.revisionId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] hover:bg-[#d59333] transition-colors"
            >
              Listen &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ */}
      <section className="space-y-6">
        <div className="border-b border-[#32302F] pb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#E8A33D]" />
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Frequently Asked Questions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">Tour Dates</h4>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              No tour dates or live shows are currently published.
            </p>
          </div>

          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">Merchandise</h4>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              No official merch store or apparel is listed.
            </p>
          </div>

          <div className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-3 shadow-lg">
            <h4 className="font-display text-xl font-700 text-[#F5F0ED]">Direct Inquiries</h4>
            <p className="text-sm text-[#CAC6C3] leading-relaxed">
              Use BandLab DM (@ngesavo). No public email or phone number is published.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: Footer Note */}
      <section className="connect-card bg-[#171514] border border-[#32302F] rounded-[8px] p-8 text-center space-y-3 shadow-xl">
        <Shield className="w-8 h-8 text-[#E8A33D] mx-auto" />
        <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Dallas, TX &mdash; Late-night on US-75 North</h3>
        <p className="text-xs font-mono text-[#CAC6C3]">
          Official artist website for Luhh Savo. All rights reserved.
        </p>
      </section>
    </div>
  );
}
