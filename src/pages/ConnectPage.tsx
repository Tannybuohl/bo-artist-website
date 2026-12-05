import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StatsStrip } from '../components/StatsStrip';
import { TrackCard } from '../components/TrackCard';
import { TRACKS, ARTIST_STATS } from '../data/tracks';
import { ExternalLink, Flame, Users, Disc, Share2 } from 'lucide-react';

export function ConnectPage() {
  const featuredTrack = TRACKS[0];
  const recentTracks = TRACKS.slice(1, 4);

  return (
    <div className="min-h-screen bg-[#0D0B0B] text-[#9F948C] flex flex-col">
      <Navbar currentPage="connect" />

      {/* SECTION 1: HERO */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(142,31,47,0.15),transparent_60%)] pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1D1B1B] border border-[#362F29] font-['Space_Mono'] text-xs text-[#8E1F2F] mx-auto">
            <Share2 size={14} />
            <span>OFFICIAL CHANNELS</span>
          </div>
          <h1 className="font-['Bebas_Neue'] text-6xl sm:text-7xl lg:text-8xl text-white tracking-tight">
            CONNECT WITH <span className="text-[#8E1F2F]">TRAPPY BO</span>
          </h1>
          <p className="font-['Montserrat'] text-base sm:text-lg text-[#9F948C] max-w-2xl mx-auto leading-relaxed">
            Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
          </p>
        </div>
      </section>

      {/* SECTION 2: STATS STRIP */}
      <StatsStrip />

      {/* SECTION 3: OFFICIAL CHANNEL CARDS (BANDLAB & TIKTOK ONLY) */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
              Verified Profiles
            </div>
            <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
              BANDLAB & TIKTOK
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* BandLab Card */}
            <div className="bg-[#1D1B1B] border border-[#362F29] p-8 rounded-[4px] flex flex-col justify-between hover:border-[#8E1F2F] transition-all group shadow-xl">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-[#8E1F2F]/10 border border-[#8E1F2F]/30 rounded-[4px] flex items-center justify-center text-[#8E1F2F] group-hover:bg-[#8E1F2F] group-hover:text-white transition-all">
                  <Disc size={28} />
                </div>
                <h3 className="font-['Bebas_Neue'] text-4xl text-white tracking-wide">BANDLAB</h3>
                <p className="font-['Montserrat'] text-sm text-[#9F948C] leading-relaxed">
                  Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
                </p>
                <div className="font-['Space_Mono'] text-xs text-[#61769F]">
                  Handle: @trappy_bo • 234 Followers • 3,709 Plays
                </div>
              </div>
              <div className="pt-8">
                <a
                  href={ARTIST_STATS.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <span>VISIT BANDLAB PROFILE</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* TikTok Card */}
            <div className="bg-[#1D1B1B] border border-[#362F29] p-8 rounded-[4px] flex flex-col justify-between hover:border-[#8E1F2F] transition-all group shadow-xl">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-[#8E1F2F]/10 border border-[#8E1F2F]/30 rounded-[4px] flex items-center justify-center text-[#8E1F2F] group-hover:bg-[#8E1F2F] group-hover:text-white transition-all">
                  <Users size={28} />
                </div>
                <h3 className="font-['Bebas_Neue'] text-4xl text-white tracking-wide">TIKTOK</h3>
                <p className="font-['Montserrat'] text-sm text-[#9F948C] leading-relaxed">
                  Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
                </p>
                <div className="font-['Space_Mono'] text-xs text-[#61769F]">
                  Handle: @trappy_bo • Official Short-Form Content
                </div>
              </div>
              <div className="pt-8">
                <a
                  href={ARTIST_STATS.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#1D1B1B] border border-[#362F29] hover:border-[#8E1F2F] text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <span>VISIT TIKTOK PROFILE</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED ALIEN EMBED PREVIEW */}
      <section className="py-20 bg-[#1D1B1B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-3">
              <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase flex items-center justify-center gap-1">
                <Flame size={14} />
                <span>Featured Playable Track</span>
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
                STREAM ALIEN FT. GOE HUNCHO
              </h2>
            </div>
            <TrackCard track={featuredTrack} />
          </div>
        </div>
      </section>

      {/* SECTION 5: LATEST TRACKS QUICK PREVIEW */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-['Space_Mono'] text-xs text-[#61769F] tracking-widest uppercase mb-2">
                Quick Stream
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl text-white tracking-wide">
                RECENT DROPS
              </h2>
            </div>
            <a
              href="music.html"
              className="font-['Space_Mono'] text-xs text-[#8E1F2F] hover:text-white uppercase tracking-widest transition-colors"
            >
              Browse Full Catalogue →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentTracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CATALOGUE LINK TEASER */}
      <section className="py-20 bg-[#1D1B1B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
            Complete Archive
          </div>
          <h2 className="font-['Bebas_Neue'] text-5xl text-white tracking-wide">
            EXPLORE ALL 72 ORIGINAL TRACKS
          </h2>
          <p className="font-['Montserrat'] text-sm text-[#9F948C] max-w-xl mx-auto leading-relaxed">
            Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
          </p>
          <div className="pt-4">
            <a
              href="music.html"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] shadow-lg transition-transform hover:scale-105"
            >
              <span>OPEN MUSIC CATALOGUE</span>
              <Disc size={16} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
