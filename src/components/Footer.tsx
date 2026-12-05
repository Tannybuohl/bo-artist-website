import { ExternalLink } from 'lucide-react';
import { ARTIST_STATS } from '../data/tracks';

export function Footer() {
  return (
    <footer className="bg-[#0D0B0B] border-t border-[#362F29] pt-16 pb-12 text-[#9F948C]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8E1F2F] flex items-center justify-center font-['Bebas_Neue'] text-2xl text-white rounded-[4px]">
                BO
              </div>
              <span className="font-['Bebas_Neue'] text-3xl text-white tracking-wider">TRAPPY BO</span>
            </div>
            <p className="text-sm font-['Montserrat'] max-w-md text-[#9F948C] leading-relaxed">
              Official artist platform of Trappy Bo. Raw hip-hop vocalist from Hammond, Louisiana. Documenting real life, loyalty, and street grit through 72 original tracks on BandLab.
            </p>
            <div className="font-['Space_Mono'] text-xs text-[#61769F]">
              {ARTIST_STATS.location} • Active since {ARTIST_STATS.activeSince}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-['Space_Mono'] text-xs tracking-widest text-white uppercase border-l-2 border-[#8E1F2F] pl-3">
              Navigation
            </h4>
            <ul className="space-y-2 font-['Space_Mono'] text-xs">
              <li>
                <a href="index.html" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="music.html" className="hover:text-white transition-colors">Music Catalogue (72)</a>
              </li>
              <li>
                <a href="about.html" className="hover:text-white transition-colors">About Trappy Bo</a>
              </li>
              <li>
                <a href="connect.html" className="hover:text-white transition-colors">Connect</a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="space-y-4">
            <h4 className="font-['Space_Mono'] text-xs tracking-widest text-white uppercase border-l-2 border-[#8E1F2F] pl-3">
              Official Channels
            </h4>
            <ul className="space-y-3 font-['Space_Mono'] text-xs">
              <li>
                <a
                  href={ARTIST_STATS.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-[#8E1F2F] transition-colors"
                >
                  <span>BandLab (@trappy_bo)</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a
                  href={ARTIST_STATS.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-[#8E1F2F] transition-colors"
                >
                  <span>TikTok (@trappy_bo)</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#362F29] flex flex-col sm:flex-row items-center justify-between gap-4 font-['Space_Mono'] text-xs text-[#9F948C]/70">
          <p>© {new Date().getFullYear()} Trappy Bo. All rights reserved.</p>
          <p className="tracking-widest uppercase">Hammond, Louisiana • BandLab Exclusive</p>
        </div>
      </div>
    </footer>
  );
}
