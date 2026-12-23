import { cn } from "@/lib/utils";

/**
 * A drawn room for listings without a photo. Flat vector shapes in the family colours, so nobody can take it for a
 * picture of the real flat. The viewBox is wider than the room, so wide banners keep the whole room. The listing id picks the room and the wall, so neighbouring cards differ.
 */
const INK = "#283848";
const DEPTH = "#316272";
const TEAL = "#18b1bf";
const WARM = "#f6bd13";
const WHITE = "#ffffff";
const WOOD = "#d9a86c";
const LEAF = "#4f9d69";

const WALLS = ["#dff3f5", "#fdf0c8", "#e6ecef", "#f8e3d3", "#e3f0e4", "#cfecef"];
const FLOORS = ["#e8d3b4", "#d7c3a5", "#cbd8db"];

const Window = ({ x, y, w = 92, h = 80 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill={WHITE} />
    <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="3" fill="#a9dfe6" />
    <path d={`M${x + 6} ${y + h - 6} l${w * 0.3} -${h * 0.35} l${w * 0.2} ${h * 0.18} l${w * 0.18} -${h * 0.28} l${w * 0.19} ${h * 0.45} z`} fill={DEPTH} opacity=".55" />
    <circle cx={x + w - 24} cy={y + 22} r="8" fill={WARM} />
    <rect x={x + w / 2 - 2} y={y + 4} width="4" height={h - 8} fill={WHITE} />
  </g>
);
const Plant = ({ x, y = 232 }: { x: number; y?: number }) => (
  <g>
    <ellipse cx={x - 9} cy={y - 46} rx="9" ry="20" fill={LEAF} transform={`rotate(-28 ${x - 9} ${y - 46})`} />
    <ellipse cx={x + 10} cy={y - 48} rx="9" ry="21" fill={LEAF} transform={`rotate(26 ${x + 10} ${y - 48})`} />
    <ellipse cx={x} cy={y - 56} rx="9" ry="22" fill="#66b27d" />
    <path d={`M${x - 16} ${y - 32} h32 l-5 32 h-22 z`} fill={DEPTH} />
  </g>
);
const Lamp = ({ x }: { x: number }) => (
  <g>
    <rect x={x - 1} y="0" width="2" height="46" fill={INK} opacity=".6" />
    <path d={`M${x - 22} 68 a22 22 0 0 1 44 0 z`} fill={WARM} />
    <circle cx={x} cy="70" r="6" fill="#ffe9a0" />
  </g>
);
const Frames = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x} y={y} width="36" height="46" rx="3" fill={WHITE} />
    <circle cx={x + 18} cy={y + 20} r="9" fill={TEAL} />
    <rect x={x + 44} y={y + 10} width="28" height="30" rx="3" fill={WHITE} />
    <rect x={x + 50} y={y + 17} width="16" height="16" fill={WARM} />
  </g>
);

const rooms = {
  bedroom: (
    <>
      <Window x={46} y={42} />
      <Frames x={236} y={56} />
      <rect x="150" y="142" width="16" height="92" rx="5" fill={DEPTH} />
      <rect x="160" y="184" width="176" height="34" rx="8" fill={WHITE} />
      <rect x="208" y="180" width="128" height="40" rx="8" fill={TEAL} />
      <rect x="170" y="170" width="40" height="22" rx="10" fill="#f4f7f8" stroke={DEPTH} strokeWidth="2" />
      <path d="M166 218 v18 M330 218 v18" stroke={INK} strokeWidth="6" />
      <Plant x={368} />
      <Lamp x={112} />
    </>
  ),
  living: (
    <>
      <Window x={250} y={38} w={110} h={86} />
      <Lamp x={196} />
      <rect x="52" y="146" width="160" height="52" rx="18" fill={DEPTH} />
      <rect x="42" y="176" width="180" height="44" rx="14" fill="#3f7c8e" />
      <rect x="66" y="154" width="42" height="34" rx="8" fill={WARM} transform="rotate(-8 87 171)" />
      <rect x="152" y="156" width="42" height="34" rx="8" fill={WHITE} transform="rotate(7 173 173)" />
      <path d="M62 220 v14 M202 220 v14" stroke={INK} strokeWidth="6" />
      <ellipse cx="270" cy="208" rx="46" ry="9" fill={WOOD} />
      <path d="M270 214 v26 M250 240 h40" stroke={INK} strokeWidth="5" />
      <rect x="254" y="190" width="14" height="16" rx="3" fill={TEAL} />
      <Plant x={360} />
    </>
  ),
  kitchen: (
    <>
      <rect x="40" y="46" width="132" height="54" rx="6" fill={DEPTH} />
      <path d="M106 52 v42 M96 72 h0 M116 72 h0" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
      <Window x={196} y={40} w={96} h={76} />
      <rect x="32" y="162" width="250" height="12" rx="4" fill={WOOD} />
      <rect x="40" y="174" width="234" height="62" fill={TEAL} />
      <path d="M118 174 v62 M196 174 v62" stroke={WHITE} strokeWidth="3" />
      <path d="M96 188 v14 M140 188 v14 M218 188 v14" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M64 162 v-20 h34 v20 z M98 148 h12" fill={WARM} stroke={WARM} strokeWidth="4" />
      <path d="M222 162 v-18 q0 -8 10 -8 h6" fill="none" stroke={INK} strokeWidth="4" />
      <rect x="318" y="86" width="62" height="150" rx="10" fill={WHITE} />
      <path d="M318 138 h62 M328 116 v12 M328 150 v22" stroke={DEPTH} strokeWidth="4" strokeLinecap="round" />
      <Lamp x={302} />
    </>
  ),
  study: (
    <>
      <Window x={150} y={34} w={112} h={88} />
      <rect x="34" y="50" width="78" height="8" rx="3" fill={WOOD} />
      <rect x="40" y="24" width="10" height="26" fill={TEAL} />
      <rect x="52" y="30" width="9" height="20" fill={WARM} />
      <rect x="63" y="20" width="11" height="30" fill={DEPTH} />
      <rect x="34" y="94" width="78" height="8" rx="3" fill={WOOD} />
      <rect x="44" y="72" width="30" height="22" rx="4" fill={WHITE} />
      <rect x="104" y="166" width="196" height="12" rx="4" fill={WOOD} />
      <path d="M116 178 v60 M288 178 v60" stroke={INK} strokeWidth="6" />
      <rect x="164" y="126" width="68" height="40" rx="5" fill={INK} />
      <rect x="169" y="131" width="58" height="30" rx="2" fill={TEAL} />
      <path d="M262 166 v-34 l18 -14" fill="none" stroke={DEPTH} strokeWidth="5" />
      <path d="M272 110 l22 4 l-10 18 z" fill={WARM} />
      <rect x="314" y="150" width="12" height="60" rx="6" fill={DEPTH} />
      <rect x="318" y="194" width="52" height="12" rx="6" fill={DEPTH} />
      <path d="M344 206 v32 M326 238 h36" stroke={INK} strokeWidth="5" />
    </>
  ),
  dining: (
    <>
      <Window x={36} y={40} w={84} h={96} />
      <Window x={280} y={40} w={84} h={96} />
      <Lamp x={200} />
      <rect x="112" y="166" width="176" height="12" rx="5" fill={WOOD} />
      <path d="M136 178 v58 M264 178 v58" stroke={INK} strokeWidth="6" />
      <path d="M86 130 v64 h34 v44 M86 194 v44" fill="none" stroke={DEPTH} strokeWidth="8" strokeLinecap="round" />
      <path d="M314 130 v64 h-34 v44 M314 194 v44" fill="none" stroke={DEPTH} strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="164" cy="163" rx="20" ry="4" fill={WHITE} />
      <ellipse cx="238" cy="163" rx="20" ry="4" fill={WHITE} />
      <path d="M190 164 h20 l-3 -18 h-14 z" fill={TEAL} />
      <circle cx="196" cy="138" r="7" fill={WARM} />
      <circle cx="207" cy="142" r="6" fill="#ee8f6b" />
    </>
  ),
  balcony: (
    <>
      <rect x="112" y="28" width="178" height="206" rx="8" fill={WHITE} />
      <rect x="120" y="36" width="162" height="198" fill="#b9e6ec" />
      <path d="M120 170 l44 -52 l30 30 l34 -46 l54 68 v64 h-162 z" fill={DEPTH} opacity=".45" />
      <circle cx="252" cy="68" r="14" fill={WARM} />
      <path d="M120 176 h162 M140 176 v58 M168 176 v58 M196 176 v58 M224 176 v58 M252 176 v58" stroke={INK} strokeWidth="4" />
      <rect x="199" y="36" width="5" height="198" fill={WHITE} />
      <path d="M92 22 q30 90 6 214 h-26 v-214 z M308 22 q-30 90 -6 214 h26 v-214 z" fill={TEAL} />
      <Plant x={46} />
      <Plant x={356} />
    </>
  ),
};

const KINDS = Object.keys(rooms) as (keyof typeof rooms)[];

export default function RoomScene({ seed, label, className }: { seed: string; label: string; className?: string }) {
  /* Sample ids end in a number: consecutive numbers give consecutive rooms. Other ids hash. */
  const digits = /(\d+)$/.exec(seed)?.[1];
  const n = seed.startsWith("sample-") && digits ? Number(digits) - 1 : [...seed].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 7);
  return (
    <svg viewBox="-300 0 1000 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={cn("block h-full w-full", className)}>
      <rect x="-300" width="1000" height="300" fill={WALLS[(n + Math.floor(n / 6)) % WALLS.length]} />
      <rect x="-300" y="228" width="1000" height="72" fill={FLOORS[n % FLOORS.length]} />
      <rect x="-300" y="226" width="1000" height="4" fill={WHITE} />
      {rooms[KINDS[n % KINDS.length]]}
    </svg>
  );
}
