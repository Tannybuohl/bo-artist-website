import { useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { ARTIST_STATS } from '../data/tracks';

interface NavbarProps {
  currentPage: 'home' | 'music' | 'about' | 'connect';
}

export function Navbar({ currentPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: 'index.html', id: 'home' },
    { name: 'MUSIC', href: 'music.html', id: 'music' },
    { name: 'ABOUT', href: 'about.html', id: 'about' },
    { name: 'CONNECT', href: 'connect.html', id: 'connect' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0D0B0B]/90 backdrop-blur-md border-b border-[#362F29]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="index.html" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-[#8E1F2F] flex items-center justify-center font-['Bebas_Neue'] text-3xl text-white rounded-[4px] shadow-lg group-hover:scale-105 transition-transform">
            BO
          </div>
          <div className="flex flex-col">
            <span className="font-['Bebas_Neue'] text-2xl tracking-wider text-white">TRAPPY BO</span>
            <span className="font-['Space_Mono'] text-[10px] text-[#9F948C] tracking-widest uppercase">Hammond, LA</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-['Space_Mono'] text-xs tracking-widest uppercase transition-colors relative py-2 ${
                  isActive ? 'text-[#8E1F2F] font-bold' : 'text-[#9F948C] hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8E1F2F]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* BandLab CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href={ARTIST_STATS.bandlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-wider rounded-[4px] shadow-md transition-all hover:scale-[1.02]"
          >
            <span>BANDLAB</span>
            <ExternalLink size={14} />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 rounded-[4px] bg-[#1D1B1B] border border-[#362F29] hover:bg-[#362F29] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#1D1B1B] border-b border-[#362F29] py-6 px-6 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`font-['Space_Mono'] text-sm tracking-widest uppercase py-3 border-b border-[#362F29]/40 ${
                    isActive ? 'text-[#8E1F2F] font-bold pl-2 border-l-2 border-l-[#8E1F2F]' : 'text-[#9F948C]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={ARTIST_STATS.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-[#8E1F2F] text-white font-['Space_Mono'] text-xs tracking-wider rounded-[4px]"
            >
              <span>LISTEN ON BANDLAB</span>
              <ExternalLink size={14} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
