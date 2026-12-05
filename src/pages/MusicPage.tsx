import { useState, useMemo } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TrackCard } from '../components/TrackCard';
import { TRACKS } from '../data/tracks';
import { Search, ArrowUpDown, Disc, Flame } from 'lucide-react';

export function MusicPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'solo' | 'goe' | 'others'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'plays' | 'az'>('newest');

  const featuredTrack = TRACKS[0];

  const filteredTracks = useMemo(() => {
    return TRACKS.filter((track) => {
      const matchesSearch =
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.collaborators.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.date.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedFilter === 'solo') {
        return track.collaborators.includes('solo');
      } else if (selectedFilter === 'goe') {
        return track.collaborators.some(c => c.toLowerCase().includes('goe huncho'));
      } else if (selectedFilter === 'others') {
        return !track.collaborators.includes('solo') && !track.collaborators.some(c => c.toLowerCase().includes('goe huncho'));
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return b.timestamp - a.timestamp;
      } else if (sortBy === 'plays') {
        const playsA = a.plays ?? -1;
        const playsB = b.plays ?? -1;
        return playsB - playsA;
      } else if (sortBy === 'az') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [searchQuery, selectedFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#0D0B0B] text-[#9F948C] flex flex-col">
      <Navbar currentPage="music" />

      {/* SECTION 1: HEADER & INTRO */}
      <section className="py-16 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#1D1B1B] border border-[#362F29] font-['Space_Mono'] text-xs text-[#8E1F2F]">
                <Disc size={14} />
                <span>FULL COMPLETE ARCHIVE</span>
              </div>
              <h1 className="font-['Bebas_Neue'] text-6xl sm:text-7xl text-white tracking-tight">
                72-TRACK <span className="text-[#8E1F2F]">CATALOGUE</span>
              </h1>
              <p className="font-['Montserrat'] text-sm sm:text-base text-[#9F948C] max-w-2xl leading-relaxed">
                Explore every original track recorded by Trappy Bo since August 2022. Stream directly via BandLab embed players, search by title or collaborator, and sort by popularity or release date.
              </p>
            </div>
            <div className="bg-[#1D1B1B] border border-[#362F29] p-4 rounded-[4px] font-['Space_Mono'] text-xs text-center">
              <span className="text-white text-2xl font-['Bebas_Neue'] block text-[#8E1F2F]">72</span>
              <span>Total Released Tracks</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SEARCH, SORT & FILTERS */}
      <section className="py-8 bg-[#1D1B1B] border-b border-[#362F29] sticky top-20 z-40 backdrop-blur-md bg-opacity-95">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9F948C]" />
              <input
                type="text"
                placeholder="Search tracks by title, collaborator, or date..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0D0B0B] border border-[#362F29] rounded-[4px] pl-12 pr-4 py-3 text-white font-['Montserrat'] text-sm focus:outline-none focus:border-[#8E1F2F]"
              />
            </div>

            {/* Filters & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Filter pills */}
              <div className="flex items-center gap-1 bg-[#0D0B0B] border border-[#362F29] p-1 rounded-[4px]">
                {[
                  { id: 'all', label: 'All (72)' },
                  { id: 'solo', label: 'Solo' },
                  { id: 'goe', label: 'GOE Huncho' },
                  { id: 'others', label: 'Others' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFilter(f.id as any)}
                    className={`px-3 py-1.5 font-['Space_Mono'] text-xs tracking-wider rounded-[2px] transition-colors ${
                      selectedFilter === f.id
                        ? 'bg-[#8E1F2F] text-white font-bold'
                        : 'text-[#9F948C] hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Sort dropdown */}
              <div className="flex items-center gap-2 bg-[#0D0B0B] border border-[#362F29] px-3 py-2 rounded-[4px]">
                <ArrowUpDown size={14} className="text-[#8E1F2F]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-white font-['Space_Mono'] text-xs focus:outline-none cursor-pointer"
                >
                  <option value="newest" className="bg-[#1D1B1B]">Newest First</option>
                  <option value="plays" className="bg-[#1D1B1B]">Most Played</option>
                  <option value="az" className="bg-[#1D1B1B]">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED ALIEN SPOTLIGHT */}
      <section className="py-16 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1D1B1B] border border-[#362F29] p-8 rounded-[4px] relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#8E1F2F] text-white font-['Space_Mono'] text-xs tracking-widest px-4 py-2 uppercase">
              Spotlight Track
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 font-['Space_Mono'] text-xs text-[#8E1F2F]">
                  <Flame size={14} />
                  <span>25 Feb 2025 • ~1.2K Plays • 3:45</span>
                </div>
                <h2 className="font-['Bebas_Neue'] text-5xl sm:text-6xl text-white tracking-wide">
                  {featuredTrack.title}
                </h2>
                <p className="font-['Montserrat'] text-sm sm:text-base text-[#9F948C] leading-relaxed">
                  Flagship collaboration with GOE Huncho - about 1.2K plays on BandLab.
                </p>
              </div>
              <div className="lg:col-span-6">
                <TrackCard track={featuredTrack} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FULL 72 TRACKS GRID */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-['Bebas_Neue'] text-3xl text-white tracking-wide">
              DISPLAYING {filteredTracks.length} OF 72 TRACKS
            </h3>
            <div className="font-['Space_Mono'] text-xs text-[#61769F]">
              Filter: {selectedFilter.toUpperCase()} | Sort: {sortBy.toUpperCase()}
            </div>
          </div>

          {filteredTracks.length === 0 ? (
            <div className="text-center py-20 bg-[#1D1B1B] border border-[#362F29] rounded-[4px]">
              <p className="font-['Space_Mono'] text-sm text-[#9F948C]">No tracks found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: GOE HUNCHO COLLABORATIONS HIGHLIGHT */}
      <section className="py-20 bg-[#1D1B1B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-['Space_Mono'] text-xs text-[#8E1F2F] tracking-widest uppercase">
                Collaborative Archive
              </div>
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
                GOE HUNCHO COLLABORATIONS
              </h2>
              <p className="font-['Montserrat'] text-sm text-[#9F948C] leading-relaxed">
                Flagship collaboration with GOE Huncho - about 1.2K plays on BandLab.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRACKS.filter(t => t.collaborators.some(c => c.toLowerCase().includes('goe huncho'))).slice(0, 4).map((t) => (
                <TrackCard key={`goe-grid-${t.id}`} track={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CATALOGUE BREAKDOWN & THEMES */}
      <section className="py-20 bg-[#0D0B0B] border-b border-[#362F29]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="font-['Space_Mono'] text-xs text-[#61769F] tracking-widest uppercase">
              Catalogue Integrity
            </div>
            <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white tracking-wide">
              AUTHENTIC HAMMOND SOUND
            </h2>
            <p className="font-['Montserrat'] text-sm text-[#9F948C]">
              Every track in the 72-song catalogue is meticulously maintained on BandLab, preserving the raw evolution of Trappy Bo's artistry.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
