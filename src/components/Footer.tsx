import { PLATFORMS } from '../data/tracks';
import { ExternalLink, Music, Radio } from 'lucide-react';

interface FooterProps {
  onRouteChange: (route: string) => void;
}

export default function Footer({ onRouteChange }: FooterProps) {
  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onRouteChange('home');
    setTimeout(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-[#121110] border-t border-[#32302F] pt-16 pb-12 text-[#CAC6C3]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Info */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-800 tracking-wider text-[#F5F0ED] mb-3">
              LUHH SAVO
            </h3>
            <p className="text-sm text-[#CAC6C3] mb-4">
              Hip-hop vocalist and songwriter from Dallas, Texas. Active on BandLab since April 2022.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1.5 rounded-[4px] border border-[#32302F] w-fit">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Dallas, TX - Late-night on US-75 North</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-display text-lg font-700 text-[#F5F0ED] mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/home" onClick={() => onRouteChange('home')} className="hover:text-[#E8A33D] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#/music" onClick={() => onRouteChange('music')} className="hover:text-[#E8A33D] transition-colors">
                  Music Catalog (50 Tracks)
                </a>
              </li>
              <li>
                <a href="#/about" onClick={() => onRouteChange('about')} className="hover:text-[#E8A33D] transition-colors">
                  About & Timeline
                </a>
              </li>
              <li>
                <a href="#/connect" onClick={() => onRouteChange('connect')} className="hover:text-[#E8A33D] transition-colors">
                  Connect & FAQ
                </a>
              </li>
              <li>
                <a href="#book" onClick={handleBookClick} className="hover:text-[#E8A33D] transition-colors font-semibold text-[#E8A33D]">
                  Book Luhh Savo
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Platforms */}
          <div>
            <h4 className="font-display text-lg font-700 text-[#F5F0ED] mb-4 uppercase tracking-wider">
              Verified Hubs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href={PLATFORMS.bandlab.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#E8A33D] transition-colors flex items-center gap-1.5"
                >
                  <Music className="w-3.5 h-3.5 text-[#E8A33D]" />
                  <span>BandLab ({PLATFORMS.bandlab.handle})</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                </a>
              </li>
              <li>
                <a 
                  href={PLATFORMS.spotify.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#E8A33D] transition-colors flex items-center gap-1.5"
                >
                  <span>Spotify ({PLATFORMS.spotify.handle})</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                </a>
              </li>
              <li>
                <a 
                  href={PLATFORMS.appleMusic.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#E8A33D] transition-colors flex items-center gap-1.5"
                >
                  <span>Apple Music</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                </a>
              </li>
              <li>
                <a 
                  href={PLATFORMS.tiktok.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#E8A33D] transition-colors flex items-center gap-1.5"
                >
                  <span>TikTok ({PLATFORMS.tiktok.handle})</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                </a>
              </li>
              <li>
                <a 
                  href={PLATFORMS.instagram.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#E8A33D] transition-colors flex items-center gap-1.5"
                >
                  <span>Instagram ({PLATFORMS.instagram.handle})</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quote & Policy */}
          <div>
            <h4 className="font-display text-lg font-700 text-[#F5F0ED] mb-4 uppercase tracking-wider">
              Artist Creed
            </h4>
            <blockquote className="italic text-sm text-[#F5F0ED] bg-[#1D1B1A] p-4 rounded-[8px] border border-[#32302F] mb-4">
              &ldquo;Mind of a hustler | heart if a thug&rdquo;
            </blockquote>
            <p className="text-xs text-[#CAC6C3]">
              Reach him via BandLab DM. No public email or phone number is published.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#32302F] flex flex-col sm:flex-row items-center justify-between text-xs text-[#CAC6C3] gap-4">
          <p>&copy; {new Date().getFullYear()} Luhh Savo. All verified rights reserved. Dallas, TX.</p>
          <div className="flex items-center gap-6">
            <span>BandLab @ngesavo</span>
            <span>·</span>
            <span>128 Followers</span>
            <span>·</span>
            <span>50 Tracks</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
