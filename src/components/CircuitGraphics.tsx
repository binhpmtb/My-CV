interface CircuitDividerProps {
  from?: 'white' | 'subtle';
  to?: 'white' | 'subtle';
  flip?: boolean;
}

export function HeroCircuitBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden print:hidden"
    >
      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {/* Static octilinear (90° / 45°) VLSI routing buses */}
        <g stroke="#8b959e" strokeLinecap="square" strokeLinejoin="miter">
          {/* Upper left-to-center bus */}
          <path
            d="M0 72 H196 L236 112 H488 L520 80 H742 L790 128 H1080"
            strokeWidth="1"
            strokeOpacity="0.22"
          />
          <path
            d="M0 84 H188 L228 124 H476"
            strokeWidth="1"
            strokeOpacity="0.13"
          />

          {/* Upper right feed toward die package */}
          <path
            d="M1440 104 H1288 L1248 144 H1148"
            strokeWidth="1"
            strokeOpacity="0.26"
          />
          <path
            d="M1440 124 H1298 L1264 158 H1196 V220"
            strokeWidth="1"
            strokeOpacity="0.18"
          />

          {/* Right outer vertical & diagonal trunk */}
          <path
            d="M1364 0 V218 L1316 266 V472 L1364 520 V680"
            strokeWidth="1"
            strokeOpacity="0.22"
          />
          <path
            d="M1382 0 V210 L1334 258 V464"
            strokeWidth="1"
            strokeOpacity="0.14"
          />

          {/* Lower right branch around die */}
          <path
            d="M1440 448 H1342 L1302 488 H1140 L1104 452 H960"
            strokeWidth="1"
            strokeOpacity="0.24"
          />
          <path
            d="M920 680 V582 L876 538 H632 L592 578 H340"
            strokeWidth="1"
            strokeOpacity="0.2"
          />

          {/* Lower left quiet anchor trace */}
          <path
            d="M0 536 H132 L172 576 H308"
            strokeWidth="1"
            strokeOpacity="0.18"
          />
          <path
            d="M68 680 V600 L108 560"
            strokeWidth="1"
            strokeOpacity="0.14"
          />

          {/* Subtle cross-bridge in mid-right open space */}
          <path
            d="M790 128 V238 L834 282 H942"
            strokeWidth="1"
            strokeOpacity="0.18"
          />
          <path
            d="M834 282 V412 L878 456 H960"
            strokeWidth="1"
            strokeOpacity="0.16"
          />
        </g>

        {/* Subtle static MIT Red accent stubs */}
        <g stroke="#750014" strokeWidth="1.25" strokeOpacity="0.55">
          <path d="M520 80 H644" />
          <path d="M1140 488 H1268" />
          <path d="M790 128 V186" />
        </g>

        {/* One-time subtle signal pulses on initial page load */}
        <path
          d="M0 72 H196 L236 112 H488 L520 80 H742 L790 128 H1080"
          pathLength={100}
          stroke="#750014"
          strokeWidth="2.25"
          className="hero-trace-pulse"
        />
        <path
          d="M0 72 H196 L236 112 H488 L520 80 H742 L790 128 H1080"
          pathLength={100}
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1"
          className="hero-trace-pulse"
        />
        <path
          d="M1440 448 H1342 L1302 488 H1140 L1104 452 H878 L834 412 V282"
          pathLength={100}
          stroke="#750014"
          strokeWidth="2.25"
          className="hero-trace-pulse-delayed"
        />
        <path
          d="M1440 448 H1342 L1302 488 H1140 L1104 452 H878 L834 412 V282"
          pathLength={100}
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="1"
          className="hero-trace-pulse-delayed"
        />
        <path
          d="M920 680 V582 L876 538 H632 L592 578 H340"
          pathLength={100}
          stroke="#8b959e"
          strokeWidth="1.5"
          className="hero-trace-pulse-delayed"
        />

        {/* Circular hollow via pads */}
        <g fill="#000000" stroke="#8b959e" strokeWidth="1.25">
          <circle cx="476" cy="124" r="3.5" strokeOpacity="0.45" />
          <circle cx="520" cy="80" r="4" stroke="#750014" />
          <circle cx="790" cy="128" r="4" strokeOpacity="0.55" />
          <circle cx="1080" cy="128" r="3.5" strokeOpacity="0.5" />
          <circle cx="1148" cy="144" r="3.5" strokeOpacity="0.5" />
          <circle cx="1196" cy="220" r="3" strokeOpacity="0.4" />
          <circle cx="834" cy="282" r="3.5" strokeOpacity="0.45" />
          <circle cx="942" cy="282" r="3.5" strokeOpacity="0.45" />
          <circle cx="960" cy="452" r="4" strokeOpacity="0.5" />
          <circle cx="1140" cy="488" r="4" stroke="#750014" />
          <circle cx="1334" cy="464" r="3" strokeOpacity="0.35" />
          <circle cx="340" cy="578" r="3.5" strokeOpacity="0.45" />
          <circle cx="308" cy="576" r="3" strokeOpacity="0.35" />
          <circle cx="632" cy="538" r="3.5" strokeOpacity="0.4" />
        </g>

        {/* Subtle outer radial vignette keeping typography quiet and legible */}
        <defs>
          <radialGradient id="hero-vignette" cx="30%" cy="46%" r="58%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.78" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="680" fill="url(#hero-vignette)" />
      </svg>
    </div>
  );
}

export function CircuitDivider({
  from = 'white',
  to = 'subtle',
  flip = false,
}: CircuitDividerProps) {
  const topFill = from === 'white' ? '#ffffff' : '#f4f5f6';
  const bottomFill = to === 'white' ? '#ffffff' : '#f4f5f6';
  const viaFill = to === 'white' ? '#ffffff' : '#f4f5f6';

  return (
    <div
      aria-hidden="true"
      className="relative h-7 w-full overflow-hidden print:hidden"
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className={`block h-full w-full ${flip ? '-scale-x-100' : ''}`}
        fill="none"
      >
        <polygon points="0,0 1440,0 1440,18 908,18 898,8 0,8" fill={topFill} />
        <polygon points="0,8 898,8 908,18 1440,18 1440,28 0,28" fill={bottomFill} />
        <path
          d="M0 8 H898 L908 18 H1440"
          stroke="#8b959e"
          strokeOpacity="0.55"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M820 8 H898 L908 18 H986"
          stroke="#750014"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-6xl px-5 sm:px-8">
        <span
          className={`absolute top-[4.5px] h-2 w-2 rounded-full border border-silver ${
            flip ? 'right-12 sm:right-20' : 'left-12 sm:left-20'
          }`}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 10 10"
          className={`absolute top-[13.5px] h-2.5 w-2.5 ${
            flip ? 'left-16 sm:left-28' : 'right-16 sm:right-28'
          }`}
        >
          <circle cx="5" cy="5" r="3.5" fill={viaFill} stroke="#750014" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
