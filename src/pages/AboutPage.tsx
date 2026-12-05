import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StatsStrip } from '../components/StatsStrip';
import { INFLUENCES } from '../data/tracks';
import { MapPin, ExternalLink } from 'lucide-react';

export function AboutPage() {
  const timeline = [
    { year: '2022', title: 'Joined BandLab', desc: 'Joined BandLab in Aug 2022; first tracks in Nov 2022 (Go far, The Story Goes, Heart of a stepper, Yo love).' },
    { year: '2023', title: 'Collaborations', desc: 'Continued releasing on BandLab, including collaborations with GOE Huncho (Dark Days ft. Trappy Bo, Old Ways, Loose Ends).' },
    { year: '2024', title: 'Releases', desc: 'Released Idolize (3 Apr 2024), Like I Do with GOE Huncho (29 Mar 2024), and Crazy with GOE Huncho (13 Oct 2024).' },
    { year: '2025', title: 'Alien & Shut ya dickhole', desc: 'Released his flagship track Alien ft. GOE Huncho (25 Feb 2025, about 1.2K plays) and Shut ya dickhole (12 Aug 2025).' },
    { year: '2026', title: '2026 Releases', desc: 'Released Frozen cold open verse (2 Jan 2026) and the Hate Me (Love Me) re-upload (1 Dec 2026).' },
  ];

  return (
    <div className="min-h-screen bg-[#0D0B0B] text-[#9F948C] flex flex-col">
      <Navbar currentPage="about" />

      {/* SECTION 1: HERO INTRO */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(142,31,47,0.12),transparent_50%)] pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1D1B1B] border border-[#362F29] font-['Space_Mono'] text-xs text-[#8E1F2F]">
              <MapPin size={14} />
              <span>HAMMOND, LOUISIANA, USA</span>
            </div>
            <h1 className="font-['Bebas_Neue'] text-6xl sm:text-7xl lg:text-8xl text-white tracking-tight">
              ABOUT <span className="text-[#8E1F2F]">TRAPPY BO</span>
            </h1>
            <p className="font-['Montserrat'] text-base sm:text-lg text-[#9F948C] leading-relaxed">
              Late-night southern trap and melodic street stories from Hammond, LA. Seventy-two tracks recorded on BandLab since August 2022, rooted in love, loyalty, loss, and street life.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS STRIP */}
      <StatsStrip />

      {/* SECTION 3: ARTIST STORY & HAMMOND ROOTS */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
                Origins & Evolution
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
                THE HAMMOND TRAP VOYAGE
              </h2>
              <p className="font-['Montserrat'] text-sm sm:text-base text-[#9F948C] leading-relaxed">
                From late-night recording sessions in Hammond to building a robust catalogue of 72 tracks on BandLab, Trappy Bo's journey is defined by absolute creative autonomy. Every vocal take reflects real experiences, unspoken codes, and deep-seated bonds forged in Louisiana.
              </p>
            </div>
            <div className="lg:col-span-6 bg-[#1D1B1B] border border-[#362F29] p-8 rounded-[4px] space-y-6">
              <h3 className="font-['Bebas_Neue'] text-3xl text-white tracking-wide border-b border-[#362F29] pb-4">
                AT A GLANCE
              </h3>
              <ul className="space-y-4 font-['Space_Mono'] text-xs">
                <li className="flex items-center justify-between py-2 border-b border-[#362F29]/40">
                  <span className="text-[#9F948C]">Hometown</span>
                  <span className="text-white font-bold">Hammond, Louisiana, USA</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#362F29]/40">
                  <span className="text-[#9F948C]">BandLab Account</span>
                  <span className="text-white font-bold">August 2022</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#362F29]/40">
                  <span className="text-[#9F948C]">Catalogue Size</span>
                  <span className="text-[#8E1F2F] font-bold">72 Original Tracks</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span className="text-[#9F948C]">Total Plays</span>
                  <span className="text-white font-bold">3,709+</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TIMELINE 2022 - 2026 */}
      <section className="py-20 bg-[#1D1B1B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
              Chronology
            </div>
            <h2 className="font-['Bebas_Neue'] text-5xl text-white tracking-wide">
              ARTIST TIMELINE (2022 - 2026)
            </h2>
            <p className="font-['Montserrat'] text-sm text-[#9F948C]">
              Key milestones across four years of relentless music production and BandLab releases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="bg-[#0D0B0B] border border-[#362F29] p-6 rounded-[4px] relative flex flex-col justify-between">
                <div className="absolute -top-4 left-6 bg-[#8E1F2F] text-white font-['Bebas_Neue'] text-xl px-3 py-1 rounded-[4px]">
                  {item.year}
                </div>
                <div className="pt-4 space-y-3">
                  <h3 className="font-['Bebas_Neue'] text-2xl text-white">{item.title}</h3>
                  <p className="text-xs font-['Montserrat'] text-[#9F948C] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: GOE HUNCHO & COLLABORATORS */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-['Space_Mono'] text-xs text-[#61769F] tracking-widest uppercase">
                Collaborative Circle
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
                GOE HUNCHO & COLLABORATORS
              </h2>
              <p className="font-['Montserrat'] text-sm sm:text-base text-[#9F948C] leading-relaxed">
                Flagship collaboration with GOE Huncho - about 1.2K plays on BandLab, alongside recordings featuring Lu1frank, !HUKOBO!, Q.C, Yvng Don, NGS WAE, and Noah Davinci.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 font-['Space_Mono'] text-xs">
              <div className="p-5 bg-[#1D1B1B] border border-[#362F29] rounded-[4px]">
                <span className="text-white font-bold text-lg block mb-1">GOE Huncho</span>
                <span className="text-[#8E1F2F]">Flagship Collaborator</span>
              </div>
              <div className="p-5 bg-[#1D1B1B] border border-[#362F29] rounded-[4px]">
                <span className="text-white font-bold text-lg block mb-1">!HUKOBO! & Crew</span>
                <span className="text-[#61769F]">Hammond Collaborations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INFLUENCES & THEMES */}
      <section className="py-20 bg-[#1D1B1B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase mb-2">
              Artistic Blueprint
            </div>
            <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide mb-8">
              INFLUENCES & INSPIRATIONS
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INFLUENCES.map((inf, idx) => (
                <div key={idx} className="bg-[#0D0B0B] border border-[#362F29] p-4 rounded-[4px]">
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
      <section className="py-20 bg-[#0D0B0B]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
            Stay Connected
          </div>
          <h2 className="font-['Bebas_Neue'] text-5xl text-white tracking-wide">
            FOLLOW BO ON BANDLAB & TIKTOK
          </h2>
          <p className="font-['Montserrat'] text-sm sm:text-base text-[#9F948C] max-w-xl mx-auto leading-relaxed">
            Follow Bo on BandLab @trappy_bo and TikTok @trappy_bo for new music.
          </p>
          <div className="pt-4">
            <a
              href="connect.html"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-widest uppercase rounded-[4px] shadow-lg transition-transform hover:scale-105"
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
