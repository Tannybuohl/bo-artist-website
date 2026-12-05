import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StatsStrip } from '../components/StatsStrip';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { TrackCard } from '../components/TrackCard';
import { TRACKS, ARTIST_STATS, CORE_THEMES, INFLUENCES } from '../data/tracks';
import { Play, ArrowRight, ExternalLink, Flame, Users } from 'lucide-react';

export function HomePage() {
  const featuredTrack = TRACKS.find(t => t.isFeatured) || TRACKS[0];
  const recentTracks = TRACKS.slice(1, 7);
  const goeTracks = TRACKS.filter(t => t.collaborators.some(c => c.toLowerCase().includes('goe huncho'))).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0D0B0B] text-[#9F948C] flex flex-col">
      <Navbar currentPage="home" />

      {/* SECTION 1: HERO */}
      <section className="relative pt-16 pb-24 overflow-hidden border-b border-[#362F29]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(142,31,47,0.15),transparent_50%)] pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1D1B1B] border border-[#362F29] font-['Space_Mono'] text-xs text-[#8E1F2F]">
                <Flame size={14} />
                <span>OFFICIAL ARTIST PLATFORM</span>
              </div>
              <h1 className="font-['Bebas_Neue'] text-7xl sm:text-8xl lg:text-[140px] tracking-tight text-white leading-none">
                BO <span className="text-[#8E1F2F]">TRAPPY BO</span>
              </h1>
              <p className="font-['Space_Mono'] text-sm sm:text-base text-[#61769F] tracking-widest uppercase">
                Hammond, Louisiana, USA • Hip-Hop Vocalist
              </p>
              <p className="font-['Montserrat'] text-base sm:text-lg text-[#9F948C] max-w-xl leading-relaxed">
                Late-night southern trap and melodic street stories from Hammond, LA. Seventy-two tracks recorded on BandLab since August 2022, rooted in love, loyalty, loss, and street life.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={ARTIST_STATS.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
                >
                  <Play size={16} className="fill-white" />
                  <span>LISTEN ON BANDLAB</span>
                </a>
                <a
                  href="music.html"
                  className="px-8 py-4 bg-[#1D1B1B] border border-[#362F29] hover:border-[#8E1F2F] text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] flex items-center gap-2 transition-colors"
                >
                  <span>BROWSE 72 TRACKS</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>

            {/* Hero Featured Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#1D1B1B] border border-[#362F29] p-6 rounded-[4px] shadow-2xl relative">
                <div className="absolute -top-3 -right-3 bg-[#8E1F2F] text-white font-['Space_Mono'] text-[10px] tracking-widest px-3 py-1 rounded-[4px] uppercase shadow">
                  Featured Drop
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-['Space_Mono'] text-[#9F948C]">
                    <span>{featuredTrack.date}</span>
                    <span className="text-[#8E1F2F] font-bold">1.2K+ PLAYS</span>
                  </div>
                  <h3 className="font-['Bebas_Neue'] text-4xl text-white tracking-wide">
                    {featuredTrack.title}
                  </h3>
                  <p className="text-sm font-['Montserrat'] text-[#9F948C]">
                    Flagship collaboration with GOE Huncho - about 1.2K plays on BandLab.
                  </p>
                  <div className="pt-2">
                    <TrackCard track={featuredTrack} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MARQUEE TICKER */}
      <MarqueeTicker />

      {/* SECTION 3: STATS STRIP */}
      <StatsStrip />

      {/* SECTION 4: LATEST DROPS & CATALOGUE PREVIEW */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase mb-2">
                Recent Releases
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
                LATEST FROM THE STUDIO
              </h2>
            </div>
            <a
              href="music.html"
              className="mt-4 md:mt-0 font-['Space_Mono'] text-xs text-white hover:text-[#8E1F2F] flex items-center gap-2 uppercase tracking-widest transition-colors"
            >
              <span>View All 72 Tracks</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: GOE HUNCHO SPOTLIGHT */}
      <section className="py-20 bg-[#1D1B1B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#0D0B0B] border border-[#362F29] font-['Space_Mono'] text-xs text-[#61769F]">
                <Users size={14} />
                <span>PRIMARY COLLABORATOR</span>
              </div>
              <h2 className="font-['Bebas_Neue'] text-5xl sm:text-6xl text-white tracking-wide">
                GOE HUNCHO SPOTLIGHT
              </h2>
              <p className="font-['Montserrat'] text-[#9F948C] leading-relaxed">
                Flagship collaboration with GOE Huncho - about 1.2K plays on BandLab.
              </p>
              <div className="grid grid-cols-2 gap-4 font-['Space_Mono'] text-xs">
                <div className="p-4 bg-[#0D0B0B] border border-[#362F29] rounded-[4px]">
                  <span className="text-white text-2xl font-['Bebas_Neue'] block">21</span>
                  <span>Tracks Together</span>
                </div>
                <div className="p-4 bg-[#0D0B0B] border border-[#362F29] rounded-[4px]">
                  <span className="text-white text-2xl font-['Bebas_Neue'] block">Hammond LA</span>
                  <span>Core Connection</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {goeTracks.map((track) => (
                <div key={track.id} className="bg-[#0D0B0B] border border-[#362F29] p-5 rounded-[4px]">
                  <span className="font-['Space_Mono'] text-[10px] text-[#8E1F2F] uppercase block mb-1">
                    {track.date}
                  </span>
                  <h4 className="font-['Bebas_Neue'] text-xl text-white mb-3 line-clamp-1">
                    {track.title}
                  </h4>
                  <div className="flex items-center justify-between font-['Space_Mono'] text-xs text-[#9F948C]">
                    <span>{track.plays !== null ? `${track.plays} plays` : ''}</span>
                    <span>{track.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CORE THEMES & MUSICAL INFLUENCES */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase mb-2">
              Lyrical Narrative
            </div>
            <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide mb-8">
              CORE THEMES
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_THEMES.map((theme, idx) => (
                <div key={idx} className="bg-[#1D1B1B] border border-[#362F29] p-6 rounded-[4px] space-y-3">
                  <div className="w-10 h-10 bg-[#8E1F2F]/10 border border-[#8E1F2F]/30 rounded-[4px] flex items-center justify-center font-['Bebas_Neue'] text-xl text-[#8E1F2F]">
                    0{idx + 1}
                  </div>
                  <h3 className="font-['Bebas_Neue'] text-2xl text-white">{theme.title}</h3>
                  <p className="text-xs font-['Montserrat'] text-[#9F948C] leading-relaxed">
                    {theme.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-['Space_Mono'] text-xs text-[#61769F] tracking-widest uppercase mb-2">
              Roots & Inspiration
            </div>
            <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide mb-8">
              MUSICAL INFLUENCES
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INFLUENCES.map((inf, idx) => (
                <div key={idx} className="bg-[#1D1B1B] border border-[#362F29] p-4 rounded-[4px]">
                  <span className="font-['Space_Mono'] text-[10px] text-[#8E1F2F] uppercase block mb-1">
                    {inf.role}
                  </span>
                  <h4 className="font-['Bebas_Neue'] text-lg text-white">
                    {inf.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CONNECT TEASER */}
      <section className="py-20 bg-[#1D1B1B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
            Official Community
          </div>
          <h2 className="font-['Bebas_Neue'] text-5xl sm:text-6xl text-white tracking-wide">
            JOIN TRAPPY BO ON BANDLAB & TIKTOK
          </h2>
          <p className="font-['Montserrat'] text-[#9F948C] max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <a
              href="connect.html"
              className="px-8 py-4 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
            >
              <span>CONNECT CHANNELS</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
