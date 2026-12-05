import { ARTIST_STATS } from '../data/tracks';
import { Users, Play, Disc, MapPin } from 'lucide-react';

export function StatsStrip() {
  const stats = [
    { label: 'BandLab Followers', value: ARTIST_STATS.followers.toLocaleString(), icon: Users },
    { label: 'Total Track Plays', value: ARTIST_STATS.totalPlays.toLocaleString(), icon: Play },
    { label: 'Original Tracks', value: ARTIST_STATS.trackCount.toString(), icon: Disc },
    { label: 'Based In', value: 'Hammond, LA', icon: MapPin },
  ];

  return (
    <section className="bg-[#1D1B1B] border-y border-[#362F29] py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-[4px] bg-[#0D0B0B] border border-[#362F29] hover:border-[#8E1F2F]/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-[4px] bg-[#8E1F2F]/10 border border-[#8E1F2F]/30 flex items-center justify-center text-[#8E1F2F] group-hover:bg-[#8E1F2F] group-hover:text-white transition-all">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="font-['Bebas_Neue'] text-2xl sm:text-3xl text-white tracking-wide">
                    {stat.value}
                  </div>
                  <div className="font-['Space_Mono'] text-[10px] sm:text-xs text-[#9F948C] tracking-wider uppercase">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
