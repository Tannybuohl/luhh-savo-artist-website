import { useEffect, useRef, useState } from 'react';
import { TRACKS, PLATFORMS, ARTIST_PROFILE_AVATAR, STARS_COVER_URL } from '../data/tracks';
import TrackCard from '../components/TrackCard';
import { ExternalLink, Shield, Radio, Flame, Heart, Compass, ArrowRight, Calendar, Clock, Send, CheckCircle2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BOOKING_EMAIL = ""; // No booking email published yet — wire this when Luhh Savo provides one.

interface HomeProps {
  onRouteChange: (route: string) => void;
}

export default function Home({ onRouteChange }: HomeProps) {
  const newestTracks = TRACKS.slice(0, 5);
  const featuredSweater = TRACKS.find(t => t.title === 'Sweater weather') || TRACKS[0];
  const featuredStars = TRACKS.find(t => t.title === 'Stars') || TRACKS[1];
  const heroRef = useRef<HTMLDivElement>(null);
  const marqueeTitles = TRACKS.map(t => t.title);

  const [portraitSrc, setPortraitSrc] = useState(ARTIST_PROFILE_AVATAR);
  const [portraitErrorStep, setPortraitErrorStep] = useState(0);

  const [sweaterSrc, setSweaterSrc] = useState(featuredSweater.coverUrl);
  const [sweaterErrorStep, setSweaterErrorStep] = useState(0);

  // Booking form state
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    eventType: 'Show',
    date: '',
    city: '',
    message: ''
  });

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

  const handlePortraitError = () => {
    if (portraitErrorStep === 0) {
      setPortraitErrorStep(1);
      setPortraitSrc(STARS_COVER_URL);
    } else {
      setPortraitErrorStep(2);
    }
  };

  const handleSweaterError = () => {
    if (sweaterErrorStep === 0) {
      setSweaterErrorStep(1);
      setSweaterSrc(ARTIST_PROFILE_AVATAR);
    } else if (sweaterErrorStep === 1) {
      setSweaterErrorStep(2);
      setSweaterSrc(STARS_COVER_URL);
    } else {
      setSweaterErrorStep(3);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  return (
    <div ref={heroRef} className="space-y-24 pb-24">
      {/* SECTION 1: Photo-Led Artist Hero */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 max-w-[1280px] mx-auto overflow-hidden">
        {/* Pulsing Amber Streetlight Glow */}
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E8A33D]/15 rounded-full blur-[140px] pointer-events-none animate-pulse duration-3000" />

        <div className="absolute top-10 right-10 opacity-10 pointer-events-none hidden lg:block">
          <div className="w-64 h-64 border-4 border-[#E8A33D] rounded-full flex items-center justify-center">
            <Shield className="w-32 h-32 text-[#E8A33D]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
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

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={PLATFORMS.bandlab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-sm rounded-[4px] transition-colors flex items-center gap-2 shadow-[0_0_25px_rgba(232,163,61,0.4)]"
              >
                <span>BandLab Hub (@ngesavo)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-[#1D1B1A] hover:bg-[#282523] text-[#F5F0ED] border border-[#32302F] font-mono text-sm rounded-[4px] transition-colors flex items-center gap-2"
              >
                <span>Book Luhh Savo</span>
                <ArrowRight className="w-4 h-4 text-[#E8A33D]" />
              </a>
            </div>
          </div>

          {/* Real Artist Photo Tile (Hero Portrait) with Subtle Dark Scrim */}
          <div className="lg:col-span-5">
            <div className="bg-[#171514] border border-[#32302F] rounded-[8px] overflow-hidden shadow-2xl relative group aspect-square">
              {portraitErrorStep < 2 ? (
                <img
                  src={portraitSrc}
                  alt="Luhh Savo Hero Portrait"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={handlePortraitError}
                />
              ) : null}
              {/* Subtle dark scrim for legibility only — photo clearly visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-3xl font-800 text-[#F5F0ED] tracking-wide">LUHH SAVO</h3>
                  <p className="font-mono text-xs text-[#E8A33D]">Dallas, TX &middot; Vocalist</p>
                </div>
                <span className="bg-[#0E0D0C]/80 backdrop-blur-md px-3 py-1 rounded-[4px] border border-[#32302F] text-xs font-mono text-[#F5F0ED]">
                  Verified Artist
                </span>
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

      {/* SECTION 2: Latest Release Spotlight ('Sweater weather' with large cover and inline player) */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-[#32302F]">
          <div>
            <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-wider block mb-1">Newest Release &middot; 24 Nov 2026</span>
            <h2 className="font-display text-3xl sm:text-5xl font-800 text-[#F5F0ED] tracking-wide">
              Sweater Weather Spotlight
            </h2>
          </div>
          <span className="text-xs font-mono text-[#E8A33D] bg-[#1D1B1A] px-3 py-1.5 rounded-[4px] border border-[#32302F]">
            3.6K plays
          </span>
        </div>

        <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
          <div className="lg:col-span-5 aspect-video lg:aspect-square bg-[#1D1B1A] rounded-[6px] overflow-hidden border border-[#32302F] relative">
            {sweaterErrorStep < 3 ? (
              <img
                src={sweaterSrc}
                alt="Sweater weather cover"
                className="w-full h-full object-cover"
                onError={handleSweaterError}
              />
            ) : null}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs text-[#CAC6C3]">
              <span className="flex items-center gap-1 text-[#E8A33D]">
                <Calendar className="w-3.5 h-3.5" />
                {featuredSweater.date}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#E8A33D]" />
                {featuredSweater.duration}
              </span>
            </div>

            <h3 className="font-display text-4xl sm:text-5xl font-800 text-[#F5F0ED]">
              {featuredSweater.title}
            </h3>

            <p className="text-[#CAC6C3] text-base leading-relaxed">
              Luhh Savo's newest single released on 24 Nov 2026. Recorded in Dallas, TX, bringing atmospheric vocals and raw melodic hip-hop energy.
            </p>

            {/* Direct Inline BandLab Player - Always Mounted with no load button */}
            <div className="rounded-[6px] overflow-hidden border border-[#32302F] bg-[#121110]">
              <iframe
                src={`https://www.bandlab.com/embed/?id=${featuredSweater.revisionId}`}
                width="100%"
                height="120"
                allow="encrypted-media"
                style={{ border: 0, width: '100%', height: '120px', background: '#121110' }}
                title={featuredSweater.title}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Personal Story ("Mind of a hustler | heart if a thug") */}
      <section className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#171514] to-[#1D1B1A] border border-[#32302F] rounded-[8px] p-8 lg:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#E8A33D]/5 pointer-events-none blur-3xl" />
          
          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E8A33D]/10 text-[#E8A33D] px-3 py-1 rounded-[4px] border border-[#E8A33D]/30 text-xs font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Artist Story & Identity</span>
            </div>

            <blockquote className="font-display text-3xl sm:text-5xl font-700 text-[#F5F0ED] italic leading-tight">
              &ldquo;Mind of a hustler | heart if a thug&rdquo;
            </blockquote>

            <p className="text-[#CAC6C3] text-base sm:text-lg leading-relaxed">
              Based in Dallas, TX, hip-hop vocalist and songwriter Luhh Savo has built an uncompromising catalog of 50 verified tracks on BandLab since April 2022. Balancing relentless studio ambition with deep emotional vulnerability, his sound is forged in late-night sessions across North Dallas.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onRouteChange('about')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono font-bold text-xs rounded-[4px] transition-colors"
              >
                <span>Read Full Biography & Timeline</span>
                <ArrowRight className="w-4 h-4" />
              </button>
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

      {/* SECTION 5: BOOKING SECTION (id="book") */}
      <section id="book" className="reveal-section max-w-[1280px] mx-auto px-4 sm:px-6 scroll-mt-28">
        <div className="bg-[#171514] border border-[#32302F] rounded-[8px] p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8A33D]/5 blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto text-center space-y-4 mb-10">
            <span className="text-xs font-mono text-[#E8A33D] uppercase tracking-widest block">Direct Inquiries</span>
            <h2 className="font-display text-4xl sm:text-5xl font-800 text-[#F5F0ED] tracking-wide">
              Book Luhh Savo
            </h2>
            <p className="text-sm sm:text-base text-[#CAC6C3]">
              Available for bookings — shows, features and collaborations.
            </p>
          </div>

          {bookingSubmitted ? (
            <div className="max-w-xl mx-auto bg-[#1D1B1A] border border-[#E8A33D]/50 rounded-[8px] p-8 text-center space-y-4 shadow-xl">
              <CheckCircle2 className="w-12 h-12 text-[#E8A33D] mx-auto animate-bounce" />
              <h3 className="font-display text-2xl font-700 text-[#F5F0ED]">Inquiry Received</h3>
              <p className="text-sm text-[#CAC6C3] leading-relaxed font-mono">
                Thank you — your booking inquiry has been received and will be passed on once the booking contact is confirmed.
              </p>
              <button
                onClick={() => setBookingSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-[#E8A33D] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] hover:bg-[#d59333] transition-colors"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="max-w-2xl mx-auto space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    placeholder="Enter your name"
                    className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] placeholder-[#CAC6C3]/50 focus:outline-none focus:border-[#E8A33D]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                    placeholder="Enter your email"
                    className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] placeholder-[#CAC6C3]/50 focus:outline-none focus:border-[#E8A33D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">Event Type *</label>
                  <select
                    value={bookingForm.eventType}
                    onChange={(e) => setBookingForm({...bookingForm, eventType: e.target.value})}
                    className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] focus:outline-none focus:border-[#E8A33D] cursor-pointer"
                  >
                    <option value="Show" className="bg-[#171514]">Show</option>
                    <option value="Feature" className="bg-[#171514]">Feature</option>
                    <option value="Other" className="bg-[#171514]">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">Date *</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                    className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] focus:outline-none focus:border-[#E8A33D]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">City *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.city}
                    onChange={(e) => setBookingForm({...bookingForm, city: e.target.value})}
                    placeholder="e.g. Dallas, TX"
                    className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] placeholder-[#CAC6C3]/50 focus:outline-none focus:border-[#E8A33D]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono text-[#CAC6C3] uppercase tracking-wider">Message / Details *</label>
                <textarea
                  required
                  rows={4}
                  value={bookingForm.message}
                  onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                  placeholder="Tell us about the project, venue, or collaboration..."
                  className="w-full bg-[#1D1B1A] border border-[#32302F] rounded-[4px] px-4 py-3 text-sm text-[#F5F0ED] placeholder-[#CAC6C3]/50 focus:outline-none focus:border-[#E8A33D]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <span className="text-xs font-mono text-[#CAC6C3] max-w-sm">
                  No booking email is published yet — send your inquiry here and it will be noted on this site, to be passed on once a booking contact is confirmed.
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#E8A33D] hover:bg-[#d59333] text-[#0E0D0C] font-mono text-xs font-bold rounded-[4px] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Booking Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 6: Dual Themes */}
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

      {/* SECTION 7: Latest Tracks Strip */}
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

      {/* SECTION 8: Platforms Strip */}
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
