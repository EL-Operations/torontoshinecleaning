// abstracts.jsx — abstract teal/black graphic compositions in place of photos

// Big organic hero composition — concentric arcs + dot grid + bubble
function HeroComposition({ accent = "bold" }) {
  const teal = "var(--tsc-teal)";
  const tealDeep = "var(--tsc-teal-deep)";
  const ink = "var(--tsc-ink)";
  return (
    <div className="tsc-hero-art" style={{ position: "relative", aspectRatio: "1 / 1", maxWidth: 540, width: "100%", margin: "0 auto" }}>
      <svg viewBox="0 0 540 540" width="100%" height="100%" style={{ display: "block" }}>
        <defs>
          <radialGradient id="hbg" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="var(--tsc-teal-mist)" />
            <stop offset="100%" stopColor="var(--tsc-soft)" />
          </radialGradient>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={teal} />
            <stop offset="100%" stopColor={tealDeep} />
          </linearGradient>
          <pattern id="dots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill={ink} opacity="0.15" />
          </pattern>
        </defs>

        {/* Background panel */}
        <rect x="0" y="0" width="540" height="540" rx="32" fill="url(#hbg)" />

        {/* Dot grid panel */}
        <rect x="40" y="280" width="260" height="220" rx="22" fill="url(#dots)" />

        {/* Big teal circle */}
        <g className="float-a">
          <circle cx="370" cy="200" r="160" fill="url(#hg)" />
        </g>

        {/* Inner black ring — rotating dashes */}
        <g className="spin-slow" style={{ transformOrigin: "370px 200px" }}>
          <circle cx="370" cy="200" r="100" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="4 8" opacity="0.55" />
        </g>

        {/* Concentric counter-rotating ring */}
        <g className="spin-rev" style={{ transformOrigin: "370px 200px" }}>
          <circle cx="370" cy="200" r="130" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 14" opacity="0.7" />
        </g>

        {/* Sparkle (pop-shimmer) */}
        <g transform="translate(370, 200)" className="sparkle-pop">
          <path d="M0 -32 L7 -8 L31 0 L7 8 L0 32 L-7 8 L-31 0 L-7 -8 Z" fill="#fff" opacity="0.95"/>
          <circle cx="0" cy="0" r="6" fill={ink}/>
        </g>

        {/* Black orb bottom-right */}
        <g className="float-c">
          <circle cx="430" cy="430" r="78" fill={ink} />
          <circle cx="430" cy="430" r="78" fill="none" stroke={teal} strokeWidth="1.5" opacity="0.4" />
        </g>

        {/* Floating mini-bubbles */}
        <g className="float-b">
          <circle cx="120" cy="120" r="22" fill={teal} opacity="0.9"/>
        </g>
        <g className="float-c">
          <circle cx="80"  cy="180" r="10" fill={ink}/>
        </g>
        <g className="float-a">
          <circle cx="180" cy="80"  r="6"  fill={tealDeep}/>
        </g>

        {/* Diagonal stripe accent */}
        <g transform="translate(40,40)">
          <rect x="0" y="0" width="80" height="6" rx="3" fill={ink}/>
          <rect x="0" y="14" width="50" height="4" rx="2" fill={ink} opacity="0.55"/>
          <rect x="0" y="26" width="30" height="4" rx="2" fill={teal}/>
        </g>

        {/* Curved arc top-right */}
        <path d="M540 60 Q 500 200 540 280" stroke={ink} strokeWidth="2" fill="none" opacity="0.3"/>
      </svg>
    </div>
  );
}

// Compact composition for service grids / inline highlights
function MiniComposition({ tone = "teal", size = 110 }) {
  const fills = {
    teal: { bg: "var(--tsc-teal-mist)", a: "var(--tsc-teal)", b: "var(--tsc-ink)" },
    ink:  { bg: "var(--tsc-ink)",        a: "var(--tsc-teal)", b: "#1c1c1c" },
  };
  const c = fills[tone] || fills.teal;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={{ display: "block" }}>
      <rect x="0" y="0" width="120" height="120" rx="14" fill={c.bg} />
      <circle cx="44" cy="56" r="34" fill={c.a} />
      <circle cx="80" cy="80" r="22" fill={c.b} />
      <circle cx="84" cy="32" r="6" fill={c.b} opacity="0.6"/>
    </svg>
  );
}

// Big banner stripe — used for CTA banners
function BannerStripes({ style = {} }) {
  return (
    <svg viewBox="0 0 400 280" width="100%" height="100%" style={{ display: "block", ...style }}>
      <defs>
        <linearGradient id="bs" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--tsc-teal)" />
          <stop offset="100%" stopColor="var(--tsc-teal-deep)" />
        </linearGradient>
      </defs>
      <circle cx="320" cy="80" r="120" fill="url(#bs)" opacity="0.95"/>
      <circle cx="320" cy="80" r="80" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.25" strokeDasharray="3 6"/>
      <circle cx="80" cy="220" r="48" fill="#fff" opacity="0.06"/>
      <g transform="translate(320, 80)">
        <path d="M0 -28 L6 -7 L27 0 L6 7 L0 28 L-6 7 L-27 0 L-6 -7 Z" fill="#fff" opacity="0.85"/>
      </g>
    </svg>
  );
}

// Decorative side blob for forms / contact
function SideBlob({ opacity = 0.5 }) {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block", opacity }}>
      <defs>
        <linearGradient id="sb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--tsc-teal)" />
          <stop offset="100%" stopColor="var(--tsc-ink)" />
        </linearGradient>
      </defs>
      <path d="M50 200 Q 50 50, 200 50 T 350 200 T 200 350 T 50 200 Z" fill="url(#sb)" />
    </svg>
  );
}

// Faux Toronto map (stylized streets/blocks)
function FauxMap() {
  return (
    <svg viewBox="0 0 600 320" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
      <defs>
        <linearGradient id="mapbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EEF2F6" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill="url(#mapbg)"/>
      {/* Blocks */}
      <g fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8">
        <rect x="40"  y="40"  width="120" height="80" rx="4"/>
        <rect x="180" y="40"  width="160" height="80" rx="4"/>
        <rect x="360" y="40"  width="80"  height="80" rx="4"/>
        <rect x="460" y="40"  width="100" height="100" rx="4"/>
        <rect x="40"  y="140" width="80"  height="60" rx="4"/>
        <rect x="140" y="140" width="140" height="60" rx="4"/>
        <rect x="300" y="140" width="120" height="60" rx="4"/>
        <rect x="440" y="160" width="120" height="80" rx="4"/>
        <rect x="40"  y="220" width="200" height="80" rx="4"/>
        <rect x="260" y="220" width="120" height="80" rx="4"/>
        <rect x="400" y="260" width="160" height="40" rx="4"/>
      </g>
      {/* Roads */}
      <g stroke="#FFFFFF" strokeWidth="6" fill="none" opacity="0.9">
        <path d="M0 130 H600"/>
        <path d="M0 210 H600"/>
        <path d="M170 0 V320"/>
        <path d="M350 0 V320"/>
        <path d="M450 0 V320"/>
      </g>
      {/* Water curve */}
      <path d="M0 290 Q 300 250 600 300 V320 H0 Z" fill="#CBD5E1" opacity="0.5"/>

      {/* Pin */}
      <g transform="translate(340, 150)">
        <circle r="48" fill="var(--tsc-teal)" opacity="0.18"/>
        <circle r="30" fill="var(--tsc-teal)" opacity="0.32"/>
        <g transform="translate(0, -8)">
          <path d="M0 -22 C -14 -22 -22 -12 -22 0 C -22 14 0 28 0 28 C 0 28 22 14 22 0 C 22 -12 14 -22 0 -22 Z" fill="var(--tsc-ink)"/>
          <circle r="6" cy="-2" fill="var(--tsc-teal)"/>
        </g>
      </g>
    </svg>
  );
}

// Mosaic of mini compositions (for centered hero variant)
function HeroMosaic() {
  return (
    <div className="tsc-hero-mosaic" style={{
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 14,
    }}>
      <MiniComposition tone="teal" size="100%" />
      <div style={{ aspectRatio: "1", background: "var(--tsc-ink)", borderRadius: 14, display: "grid", placeItems: "center", color: "var(--tsc-teal)" }}>
        <svg viewBox="0 0 24 24" width="46" height="46" fill="currentColor"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/></svg>
      </div>
      <MiniComposition tone="ink" size="100%" />
      <div style={{ aspectRatio: "1", background: "var(--tsc-teal)", borderRadius: 14 }}/>
      <MiniComposition tone="teal" size="100%" />
    </div>
  );
}

Object.assign(window, { HeroComposition, MiniComposition, BannerStripes, SideBlob, FauxMap, HeroMosaic });
