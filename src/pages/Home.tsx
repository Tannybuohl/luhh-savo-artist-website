import { TRACKS, PLATFORMS } from '../data/tracks';
import TrackCard from '../components/TrackCard';
import { Play, ExternalLink, Shield, Radio, Flame, Heart, Compass, ArrowRight } from 'lucide-react';

interface HomeProps {
  onRouteChange: (route: string) => void;
}

export default function Home({ onRouteChange }: HomeProps) {
  const newestTracks = TRACKS.slice(0, 5);
  const featuredSweater = TRACKS.find(t => t.title === 'Sweater weather') || TRACKS[0];
  const featuredStars = TRACKS.find(t => t.title === 'Stars') || TRACKS[1];

  return (
    <div className="space-y-24 pb-24">
      {/* SECTION 1: Hero */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 max-w-[1280px] mx-auto overflow-hidden">
        <div className="absolute top-10 right-10 opacity-10 pointer-events-none hidden lg:block">
          <div className="w-64 h-64 border-4 border-[#E8A33D] rounded-full flex items-center justify-center">
            <Shield className="w-32 h-32 text-[#E8A33D]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs px-3 py-1 rounded-[4px] font-bold tracking-wider flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                US-75 NORTH DALLAS
              </span>
              <span className="text-[#CAC6C3] text-xs font-mono">
                Active since Apr 2022
              </span>
            </div>

            <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tight text-[#F5F0ED] uppercase leading-none">
              LUHH SAVO
            </h1>

            <p className="font-mono text-sm sm:text-base text-[#E8A33D] tracking-wider uppercase">
              DALLAS, TX / VOCALIST - SONGWRITER / HIP HOP
            </p>

            <blockquote className="border-l-2 border-[#E8A33D] pl-4 my-4 italic text-lg sm:text-xl text-[#F5F0ED] max-w-2xl font-serif">
              &ldquo;Mind of a hustler | heart if a thug&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={PLATFORMS.bandlab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-sm rounded-[4px] transition-colors flex items-center gap-2 shadow-lg"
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
            <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-6 space-y-6 shadow-2xl">
              <h3 className="font-display text-xl font-700 text-[#F5F0ED] uppercase tracking-wider border-b border-[#32302F] pb-3 flex items-center justify-between">
                <span>Verified Stats</span>
                <Radio className="w-4 h-4 text-[#E8A33D] animate-pulse" />
              </h3>

              <div className="space-y-4 font-mono">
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

              <div className="pt-4 border-t border-[#32302F] text-xs text-[#CAC6C3]">
                Official BandLab Handle: <span className="text-[#E8A33D] font-mono">@ngesavo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Newest Music */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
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
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 lg:p-12 relative overflow-hidden">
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
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-xs rounded-[4px] transition-colors"
              >
                <span>Play on BandLab</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 75 North After Dark */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F]">
              <Compass className="w-3.5 h-3.5" />
              <span>Dallas Roots & Highway Culture</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-800 text-[#F5F0ED]">
              75 North After Dark
            </h3>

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

          <div className="lg:col-span-5 bg-[#121110] border border-[#32302F] rounded-[6px] p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-[#E8A33D]/10 border border-[#E8A33D]/30 rounded-full flex items-center justify-center mx-auto text-[#E8A33D]">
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
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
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
          <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-6">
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
          <div className="bg-[#171514] border border-[#6E1423]/50 rounded-[8px] p-8 space-y-6 relative overflow-hidden">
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
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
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
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 text-center space-y-6">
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
