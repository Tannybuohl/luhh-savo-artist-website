import { useState, useMemo } from 'react';
import { TRACKS, UNLISTED_TRACKS, PLATFORMS, Track } from '../data/tracks';
import TrackCard from '../components/TrackCard';
import { Search, Filter, ExternalLink, Disc, Music as MusicIcon, Award, User, Lock } from 'lucide-react';

export default function Music() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'plays'>('newest');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedCollab, setSelectedCollab] = useState<string>('all');

  // Completed versions batch (Dec 2025 / completed tracks)
  const completedBatch = TRACKS.filter(t => t.date.includes('Dec 2025') || t.date.includes('23 Dec 2025') || t.title.toLowerCase().includes('completed') || t.title.toLowerCase().includes('version'));

  // Collaborators summary
  const collaboratorCounts = [
    { name: 'KTM Sauce God', count: 6 },
    { name: 'FMSONNY', count: 2 },
    { name: 'Cameron Arthur', count: 2 },
    { name: 'PapaFrost', count: 2 },
    { name: 'M', count: 1 },
    { name: 'zay (and Vincent Jones)', count: 1 },
  ];

  const filteredTracks = useMemo(() => {
    let result = [...TRACKS];

    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || 
        t.collaborator.toLowerCase().includes(q) ||
        t.date.toLowerCase().includes(q)
      );
    }

    // Year filter
    if (selectedYear !== 'all') {
      result = result.filter(t => t.date.includes(selectedYear));
    }

    // Collaborator filter
    if (selectedCollab !== 'all') {
      result = result.filter(t => t.collaborator.toLowerCase().includes(selectedCollab.toLowerCase()));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'plays') {
        return b.playsNum - a.playsNum;
      }
      return 0;
    });

    return result;
  }, [searchTerm, sortBy, selectedYear, selectedCollab]);

  return (
    <div className="space-y-24 pb-24 max-w-[1280px] mx-auto px-4 sm:px-6 pt-12">
      {/* SECTION 1: Catalog Header */}
      <section className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1 rounded-[4px] border border-[#32302F]">
              <Disc className="w-3.5 h-3.5 animate-spin" />
              <span>BandLab Master Catalog</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-800 text-[#F5F0ED] tracking-wide">
              MUSIC CATALOG
            </h1>
            <p className="text-sm sm:text-base text-[#CAC6C3]">
              50 verified tracks, Apr 2022 to Nov 2026. Vocalist and songwriter Luhh Savo (@ngesavo).
            </p>
          </div>

          <a
            href={PLATFORMS.bandlab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] transition-colors flex items-center gap-2 shrink-0"
          >
            <span>Open BandLab Catalog</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* SECTION 2: Verified Releases Grid with Filters */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[#171514] border border-[#32302F] p-4 rounded-[8px]">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#CAC6C3]" />
            <input
              type="text"
              placeholder="Search 50 tracks by title, collaborator, date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] pl-10 pr-4 py-2.5 text-sm text-[#F5F0ED] placeholder-[#CAC6C3]/60 focus:outline-none focus:border-[#E8A33D]"
            />
          </div>

          {/* Filters & Sorting */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-[#1D1B1A] border border-[#32302F] px-3 py-2 rounded-[4px]">
              <Filter className="w-3.5 h-3.5 text-[#E8A33D]" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-transparent text-xs text-[#F5F0ED] focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#171514]">All Years</option>
                <option value="2026" className="bg-[#171514]">2026</option>
                <option value="2025" className="bg-[#171514]">2025</option>
                <option value="2024" className="bg-[#171514]">2024</option>
                <option value="2023" className="bg-[#171514]">2023</option>
                <option value="2022" className="bg-[#171514]">2022</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-[#1D1B1A] border border-[#32302F] px-3 py-2 rounded-[4px]">
              <User className="w-3.5 h-3.5 text-[#E8A33D]" />
              <select
                value={selectedCollab}
                onChange={(e) => setSelectedCollab(e.target.value)}
                className="bg-transparent text-xs text-[#F5F0ED] focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#171514]">All Collaborators</option>
                <option value="ktm" className="bg-[#171514]">KTM Sauce God</option>
                <option value="fmsonny" className="bg-[#171514]">FMSONNY</option>
                <option value="cameron" className="bg-[#171514]">Cameron Arthur</option>
                <option value="papafrost" className="bg-[#171514]">PapaFrost</option>
                <option value="m" className="bg-[#171514]">M</option>
                <option value="zay" className="bg-[#171514]">zay</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-[#1D1B1A] border border-[#32302F] px-3 py-2 rounded-[4px]">
              <span className="text-xs text-[#CAC6C3]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs text-[#F5F0ED] focus:outline-none cursor-pointer font-mono"
              >
                <option value="newest" className="bg-[#171514]">Newest First</option>
                <option value="oldest" className="bg-[#171514]">Oldest First</option>
                <option value="plays" className="bg-[#171514]">Most Played</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTracks.map((track) => (
            <TrackCard key={track.revisionId} track={track} />
          ))}
        </div>

        {filteredTracks.length === 0 && (
          <div className="text-center py-16 bg-[#171514] border border-[#32302F] rounded-[8px]">
            <p className="text-sm font-mono text-[#CAC6C3]">No tracks match your search criteria.</p>
          </div>
        )}
      </section>

      {/* SECTION 3: Completed Versions Batch */}
      <section className="space-y-6">
        <div className="border-b border-[#32302F] pb-4">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Curated Batch</span>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Completed Versions Batch (Dec 2025)</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {completedBatch.map((track) => (
            <TrackCard key={track.revisionId} track={track} />
          ))}
        </div>
      </section>

      {/* SECTION 4: Collaborations Summary */}
      <section className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[4px] bg-[#E8A33D]/10 border border-[#E8A33D]/30 flex items-center justify-center text-[#E8A33D]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-[#E8A33D] uppercase">Collaborative Network</span>
            <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Featured Collaborators</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {collaboratorCounts.map((collab, index) => (
            <div key={index} className="bg-[#1D1B1A] border border-[#32302F] p-4 rounded-[6px] text-center space-y-1">
              <span className="font-display text-xl font-700 text-[#E8A33D] block">{collab.count} Tracks</span>
              <span className="text-xs font-mono text-[#F5F0ED] block">{collab.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Apple Music Feature */}
      <section className="bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block">External Feature</span>
          <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">
            pretty girls r evil (feat. luhh savo)
          </h3>
          <p className="text-sm text-[#CAC6C3]">
            By Eazyy Bin Laden &middot; Released 10 January 2026. Available on Apple Music (Link out only, no embedded player).
          </p>
        </div>

        <a
          href="https://music.apple.com/us/album/pretty-girls-r-evil-feat-luhh-savo/1867267814?i=1867267815"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] transition-colors flex items-center gap-2 shrink-0"
        >
          <span>Listen on Apple Music</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* SECTION 6: Not Currently Streaming */}
      <section className="space-y-6">
        <div className="border-b border-[#32302F] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#CAC6C3] mb-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Archive / Unreleased</span>
          </div>
          <h2 className="font-display text-3xl font-800 text-[#F5F0ED]">Not Currently Streaming</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNLISTED_TRACKS.map((item, idx) => (
            <div key={idx} className="bg-[#171514] border border-[#32302F] rounded-[6px] p-5 space-y-2">
              <h4 className="font-display text-lg font-700 text-[#F5F0ED]">{item.title}</h4>
              <div className="flex items-center justify-between text-xs font-mono text-[#CAC6C3]">
                <span>Date: {item.date}</span>
                <span className="text-[#E8A33D] bg-[#1D1B1A] px-2 py-0.5 rounded border border-[#32302F]">{item.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
