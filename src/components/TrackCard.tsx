import { useState } from 'react';
import { Track } from '../data/tracks';
import { ExternalLink, Calendar, Clock, User, Disc } from 'lucide-react';

interface TrackCardProps {
  track: Track;
  priority?: boolean;
}

export default function TrackCard({ track }: TrackCardProps) {
  const [imgSrc, setImgSrc] = useState(track.coverUrl);
  const [errorStep, setErrorStep] = useState(0);

  const handleError = () => {
    if (errorStep === 0) {
      // Try middle fallback (www.bandlab.com API v1.3 / revision cover endpoint)
      setErrorStep(1);
      setImgSrc(`https://www.bandlab.com/api/v1.3/revisions/${track.revisionId}/cover`);
    } else if (errorStep === 1) {
      // Try second middle fallback
      setErrorStep(2);
      setImgSrc(`https://www.bandlab.com/revisions/${track.revisionId}/cover.jpg`);
    } else {
      // Final fallback: Amber/burgundy gradient tile with track title / monogram
      setErrorStep(3);
    }
  };

  return (
    <div className="reveal-card bg-[#171514] border border-[#32302F] rounded-[8px] p-5 hover:border-[#E8A33D] transition-all duration-400 transform hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(232,163,61,0.15)] flex flex-col justify-between group">
      <div>
        {/* Real Cover Image & Embedded BandLab Player Container */}
        <div className="relative aspect-video bg-[#1D1B1A] rounded-[6px] overflow-hidden mb-4 border border-[#32302F]">
          {errorStep < 3 ? (
            <img
              src={imgSrc}
              alt={`${track.title} cover`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              onError={handleError}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#6E1423] via-[#171514] to-[#E8A33D]/30 flex flex-col items-center justify-center p-4 text-center">
              <Disc className="w-8 h-8 text-[#E8A33D] mb-1 animate-pulse" />
              <span className="font-display text-lg font-700 text-[#F5F0ED] tracking-wide line-clamp-1">{track.title}</span>
              <span className="text-[10px] font-mono text-[#E8A33D] uppercase tracking-widest mt-0.5">LUHH SAVO</span>
            </div>
          )}

          {/* Plays Badge */}
          <div className="absolute top-3 right-3 z-10 bg-[#0E0D0C]/85 backdrop-blur-md px-2.5 py-1 rounded-[4px] border border-[#32302F] text-xs font-mono text-[#E8A33D]">
            {track.playsStr} plays
          </div>
        </div>

        {/* Embedded BandLab Player - Always Mounted, Direct Inline with no load button */}
        <div className="mb-4 rounded-[6px] overflow-hidden border border-[#32302F] bg-[#121110]">
          <iframe
            src={`https://www.bandlab.com/embed/?id=${track.revisionId}`}
            width="100%"
            height="110"
            allow="encrypted-media"
            style={{ border: 0, width: '100%', height: '110px', background: '#121110' }}
            title={track.title}
            loading="lazy"
          />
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
        <span className="text-[#E8A33D] font-medium">BandLab Player Active</span>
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
