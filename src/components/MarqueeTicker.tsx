export function MarqueeTicker() {
  const items = [
    'TRAPPY BO',
    'HAMMOND, LOUISIANA',
    '72 BANDLAB TRACKS',
    'ALIEN FT. GOE HUNCHO',
    'STREET LOYALTY & LOSS',
    '@TRAPPY_BO BANDLAB & TIKTOK',
  ];

  return (
    <div className="bg-[#8E1F2F] text-white py-3 overflow-hidden whitespace-nowrap border-y border-[#362F29]">
      <div className="inline-flex animate-marquee items-center gap-12 font-['Space_Mono'] text-xs tracking-widest uppercase">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-12">
            <span className="font-bold">{item}</span>
            <span className="w-2 h-2 rounded-full bg-white/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
