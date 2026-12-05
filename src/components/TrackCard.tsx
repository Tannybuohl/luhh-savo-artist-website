import { useState } from 'react';
import { Track } from '../data/tracks';
import { Play, ExternalLink, Calendar, Clock, User, Disc } from 'lucide-react';

interface TrackCardProps {
  track: Track;
  priority?: boolean;
}

export default function TrackCard({ track }: TrackCardProps) {
  const [showEmbed, setShowEmbed] = useState(false);

  // Check if custom cover art applies
  const isCustomArtTrack = track.hasCustomArt || ['Stars', 'Fuck that', 'Leave em lonely', 'Bars -ngesavo', 'Halloween'].includes(track.title);

  return (
    <div className="reveal-card bg-[#171514] border border-[#32302F] rounded-[8px] p-5 hover:border-[#E8A33D] transition-all duration-400 transform hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(232,163,61,0.15)] flex flex-col justify-between group">
      <div>
        {/* Top Header / Visual Container */}
        <div className="relative aspect-video bg-[#1D1B1A] rounded-[6px] overflow-hidden mb-4 border border-[#32302F]">
          {showEmbed ? (
            <iframe
              src={`https://www.bandlab.com/embed/?id=${track.revisionId}`}
              width="100%"
              height="100%"
              allow="encrypted-media"
              style={{ border: 0, width: '100%', height: '100%', background: '#121110' }}
              title={track.title}
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#1D1B1A] to-[#121110] group-hover:scale-105 transition-transform duration-500">
              {isCustomArtTrack ? (
                <div className="absolute inset-0 bg-[#6E1423]/20 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#E8A33D_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="relative z-10 text-center px-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#E8A33D] block mb-1">Custom Art Edition</span>
                    <h5 className="font-display text-xl font-700 text-[#F5F0ED] tracking-wide">{track.title}</h5>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <Disc className="w-10 h-10 text-[#CAC6C3]/40 mx-auto mb-2 group-hover:text-[#E8A33D] transition-colors" />
                  <span className="font-display text-lg font-700 text-[#F5F0ED] line-clamp-1">{track.title}</span>
                </div>
              )}

              {/* Animated VU Meter Bars */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-center gap-1 h-6">
                {[40, 70, 30, 90, 50, 80, 60, 20, 75, 45, 85, 35].map((h, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-[#E8A33D]/60 rounded-full group-hover:bg-[#E8A33D] transition-colors"
                    style={{ 
                      height: `${h}%`,
                      animation: `pulse 1.5s infinite ease-in-out ${i * 0.1}s`
                    }}
                  />
                ))}
              </div>

              {/* Play Button Overlay */}
              <button
                onClick={() => setShowEmbed(true)}
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 bg-black/50 backdrop-blur-[2px]"
                aria-label={`Play ${track.title}`}
              >
                <div className="w-12 h-12 rounded-full bg-[#E8A33D] text-[#0E0D0C] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </button>
            </div>
          )}

          {/* Plays Badge */}
          <div className="absolute top-3 right-3 bg-[#0E0D0C]/80 backdrop-blur-md px-2.5 py-1 rounded-[4px] border border-[#32302F] text-xs font-mono text-[#E8A33D]">
            {track.playsStr} plays
          </div>
        </div>

        {/* Track Title */}
        <h4 className="font-display text-xl font-700 text-[#F5F0ED] mb-2 tracking-wide">
          {track.title}
        </h4>

        {/* Track Metadata */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#CAC6C3] mb-4 font-mono">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-[#E8A33D]" />
            {track.date}
          </span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#E8A33D]" />
            {track.duration}
          </span>
          {track.collaborator !== '-' && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1 text-[#E8A33D]">
                <User className="w-3 h-3" />
                ft. {track.collaborator}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Action footer */}
      <div className="pt-3 border-t border-[#32302F] flex items-center justify-between text-xs font-mono">
        {!showEmbed ? (
          <button
            onClick={() => setShowEmbed(true)}
            className="text-[#E8A33D] hover:underline flex items-center gap-1 font-medium"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Load BandLab Player</span>
          </button>
        ) : (
          <button
            onClick={() => setShowEmbed(false)}
            className="text-[#CAC6C3] hover:text-[#F5F0ED]"
          >
            Hide Player
          </button>
        )}
        <a
          href={`https://www.bandlab.com/track/${track.revisionId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#CAC6C3] hover:text-[#E8A33D] flex items-center gap-1"
        >
          <span>BandLab Link</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
