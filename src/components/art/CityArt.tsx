import { cn } from "@/lib/utils";

/** Three study cities, drawn: Klagenfurt (lake and mountains), Graz (clock tower on its hill), Vienna (giant wheel). */
const spokes = [0, 30, 60, 90, 120, 150];
const cabins = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);

export default function CityArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="Drawing of Klagenfurt, Graz and Vienna" className={cn("block h-auto w-full", className)}>
      <rect width="360" height="200" rx="24" fill="#dff3f5" />
      <circle cx="176" cy="42" r="17" fill="#f6bd13" />
      {/* Klagenfurt */}
      <path d="M0 140 L38 82 L58 108 L86 62 L134 140 Z" fill="#316272" opacity=".75" />
      <path d="M76 78 L86 62 L96 78 L86 74 Z" fill="#ffffff" />
      <rect y="138" width="128" height="30" fill="#18b1bf" />
      <path d="M14 150 h26 M62 158 h34" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 146 v-26 l18 22 z" fill="#ffffff" />
      {/* Graz */}
      <path d="M118 168 q52 -92 108 0 z" fill="#4f9d69" />
      <rect x="158" y="82" width="28" height="46" fill="#ffffff" />
      <path d="M154 84 L172 58 L190 84 Z" fill="#c4574a" />
      <circle cx="172" cy="98" r="9" fill="#283848" />
      <path d="M172 92 v6 h5" stroke="#f6bd13" strokeWidth="2" fill="none" />
      {/* Vienna */}
      <g stroke="#283848" strokeWidth="2.5" fill="none">
        <circle cx="284" cy="92" r="52" />
        {spokes.map((a) => (
          <path key={a} d="M232 92 h104" transform={`rotate(${a} 284 92)`} />
        ))}
        <path d="M284 92 L258 168 M284 92 L310 168" strokeWidth="5" />
      </g>
      {cabins.map((a) => (
        <rect key={a} x={279 + 52 * Math.cos(a)} y={89 + 52 * Math.sin(a)} width="10" height="9" rx="2" fill="#c4574a" />
      ))}
      <path d="M0 168 h360 v8 a24 24 0 0 1 -24 24 h-312 a24 24 0 0 1 -24 -24 z" fill="#e8d3b4" />
      <g fill="#283848" fontSize="12" fontWeight="700" textAnchor="middle">
        <text x="62" y="189">Klagenfurt</text>
        <text x="172" y="189">Graz</text>
        <text x="284" y="189">Vienna</text>
      </g>
    </svg>
  );
}
