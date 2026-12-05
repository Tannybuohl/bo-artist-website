import { useState, useEffect } from 'react';
import { Track } from '../data/tracks';
import { Play, Calendar, Clock, ExternalLink } from 'lucide-react';

interface TrackCardProps {
  track: Track;
}

export function TrackCard({ track }: TrackCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [coverImg, setCoverImg] = useState<string>(
    'https://bl-prod-images.azureedge.net/v1.0/users/ef043605-0064-4beb-9606-ac3670c2a506/'
  );

  useEffect(() => {
    let isMounted = true;
    async function fetchCover() {
      try {
        const res = await fetch('https://bandlab.com/api/v1.3/users/803e7bc6-c4db-4509-b924-2b51fe018209/songs');
        if (res.ok) {
          const data = await res.json();
          const songs = data.songs || data.data || data;
          if (Array.isArray(songs)) {
            const matched = songs.find(
              (s: any) =>
                s.title &&
                s.title.trim().toLowerCase() === track.title.trim().toLowerCase()
            );
            if (matched && matched.picture && matched.picture.url && isMounted) {
              setCoverImg(matched.picture.url);
            }
          }
        }
      } catch (err) {
        // Fallback to Azure Edge user profile image / cover if CORS or network blocks
      }
    }
    fetchCover();
    return () => {
      isMounted = false;
    };
  }, [track.title]);

  return (
    <div className="bg-[#1D1B1B] border border-[#362F29] rounded-[4px] p-5 hover:border-[#8E1F2F] transition-all duration-300 flex flex-col justify-between group shadow-lg">
      <div>
        {/* Cover Image & Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-[4px] overflow-hidden bg-[#0D0B0B] border border-[#362F29] shrink-0">
            <img
              src={coverImg}
              alt={track.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() =>
                setCoverImg(
                  'https://bl-prod-images.azureedge.net/v1.0/users/ef043605-0064-4beb-9606-ac3670c2a506/'
                )
              }
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1 text-[11px] font-['Space_Mono'] text-[#9F948C]">
              <span className="flex items-center gap-1">
                <Calendar size={11} className="text-[#8E1F2F]" />
                {track.date}
              </span>
            </div>
            <h3 className="font-['Bebas_Neue'] text-2xl text-white tracking-wide group-hover:text-[#8E1F2F] transition-colors line-clamp-1">
              {track.title}
            </h3>
            <div className="text-[10px] font-['Space_Mono'] text-[#61769F] uppercase tracking-wider truncate mt-0.5">
              {track.collaborators.join(', ')}
            </div>
          </div>
        </div>

        {/* Metadata: Plays & Duration (No play count text for 'No Lie' where plays === null) */}
        <div className="flex items-center justify-between text-xs font-['Space_Mono'] text-[#9F948C] mb-4 pb-3 border-b border-[#362F29]">
          {track.plays !== null ? (
            <span className="flex items-center gap-1">
              <Play size={12} className="text-[#8E1F2F]" />
              {track.plays.toLocaleString()} plays
            </span>
          ) : (
            <span />
          )}
          <span className="flex items-center gap-1 ml-auto">
            <Clock size={12} className="text-[#61769F]" />
            {track.duration}
          </span>
        </div>
      </div>

      {/* BandLab Embed Player or Play Toggle */}
      <div className="mt-auto">
        {isPlaying ? (
          <div className="w-full rounded-[4px] overflow-hidden border border-[#362F29] bg-[#0D0B0B]">
            <iframe
              src={`https://www.bandlab.com/embed/?id=${track.revisionId}`}
              width="100%"
              height="120"
              frameBorder="0"
              allow="encrypted-media"
              title={track.title}
              className="w-full"
            />
            <button
              onClick={() => setIsPlaying(false)}
              className="w-full py-1.5 bg-[#362F29] hover:bg-[#8E1F2F] text-white font-['Space_Mono'] text-[10px] tracking-widest uppercase transition-colors"
            >
              Close Player
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(true)}
              className="flex-1 py-2.5 bg-[#8E1F2F] hover:bg-[#8E1F2F]/80 text-white font-['Space_Mono'] text-xs tracking-wider rounded-[4px] flex items-center justify-center gap-2 transition-all group-hover:shadow-md"
            >
              <Play size={14} className="fill-white" />
              <span>PLAY TRACK</span>
            </button>
            <a
              href={`https://www.bandlab.com/trappy_bo`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#0D0B0B] border border-[#362F29] hover:border-[#8E1F2F] text-[#9F948C] hover:text-white rounded-[4px] transition-colors"
              title="Open on BandLab"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
