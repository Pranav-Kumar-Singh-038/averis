import { LuArrowRight, LuArrowDown, LuGlobe } from 'react-icons/lu';

function HeroVisual() {
  return (
    <svg className="hero-svg" viewBox="0 0 560 520" role="img" aria-label="Abstract visual of connected enterprise intelligence systems">
      <defs>
        <linearGradient id="hv-bg" x1="0" y1="0" x2="560" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0d1f3c" />
          <stop offset="1" stopColor="#060d1a" />
        </linearGradient>
        <radialGradient id="hv-core" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#9ccbff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#4d8dff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4d8dff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hv-ambient" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#2563eb" stopOpacity="0.35" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <pattern id="hv-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#7fb0ff" strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
        <clipPath id="hv-clip">
          <rect width="560" height="520" rx="28" />
        </clipPath>
      </defs>

      <rect width="560" height="520" rx="28" fill="url(#hv-bg)" />
      <g clipPath="url(#hv-clip)">
        <rect width="560" height="520" fill="url(#hv-grid)" />
        <circle cx="280" cy="260" r="300" fill="url(#hv-ambient)" />

        {/* orbital rings */}
        <g className="orbit orbit-slow">
          <circle cx="280" cy="260" r="212" fill="none" stroke="#7fb0ff" strokeOpacity="0.22" strokeDasharray="3 10" />
          <circle cx="280" cy="48" r="4" fill="#8cc2ff" />
          <circle cx="76" cy="366" r="3" fill="#8cc2ff" fillOpacity="0.8" />
        </g>
        <g className="orbit orbit-reverse">
          <circle cx="280" cy="260" r="160" fill="none" stroke="#7fb0ff" strokeOpacity="0.28" strokeDasharray="2 7" />
          <circle cx="420" cy="152" r="4.5" fill="#63d5ff" />
          <circle cx="170" cy="390" r="3.5" fill="#63d5ff" fillOpacity="0.8" />
        </g>
        <circle cx="280" cy="260" r="108" fill="none" stroke="#7fb0ff" strokeOpacity="0.16" />
        <circle cx="280" cy="260" r="64" fill="none" stroke="#7fb0ff" strokeOpacity="0.24" />

        {/* core */}
        <circle className="core-halo" cx="280" cy="260" r="96" fill="url(#hv-core)" />
        <circle cx="280" cy="260" r="9" fill="#d6e9ff" />
        <circle cx="280" cy="260" r="16" fill="none" stroke="#9ccbff" strokeOpacity="0.6" />

        {/* static nodes */}
        {[
          [280, 152], [392, 206], [394, 316], [280, 368], [166, 316], [168, 206],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="7" fill="#0b1a33" stroke="#6aa5ff" strokeOpacity="0.7" />
            <circle cx={x} cy={y} r="2.4" fill="#9ccbff" />
          </g>
        ))}
        <path d="M280 152 392 206 394 316 280 368 166 316 168 206Z" fill="none" stroke="#7fb0ff" strokeOpacity="0.14" />

        {/* capability chips */}
        <g className="chip chip-1">
          <rect x="34" y="92" width="128" height="42" rx="14" fill="#0c1c35" fillOpacity="0.92" stroke="#7fb0ff" strokeOpacity="0.28" />
          <circle cx="55" cy="113" r="4" fill="#63d5ff" />
          <text x="68" y="117.5" className="svg-chip-text">AI Agents</text>
        </g>
        <g className="chip chip-2">
          <rect x="398" y="60" width="132" height="42" rx="14" fill="#0c1c35" fillOpacity="0.92" stroke="#7fb0ff" strokeOpacity="0.28" />
          <circle cx="419" cy="81" r="4" fill="#63d5ff" />
          <text x="432" y="85.5" className="svg-chip-text">Automation</text>
        </g>
        <g className="chip chip-3">
          <rect x="28" y="392" width="136" height="42" rx="14" fill="#0c1c35" fillOpacity="0.92" stroke="#7fb0ff" strokeOpacity="0.28" />
          <circle cx="49" cy="413" r="4" fill="#63d5ff" />
          <text x="62" y="417.5" className="svg-chip-text">Integration</text>
        </g>
        <g className="chip chip-4">
          <rect x="392" y="420" width="128" height="42" rx="14" fill="#0c1c35" fillOpacity="0.92" stroke="#7fb0ff" strokeOpacity="0.28" />
          <circle cx="413" cy="441" r="4" fill="#63d5ff" />
          <text x="426" y="445.5" className="svg-chip-text">Analytics</text>
        </g>
      </g>
      <rect width="560" height="520" rx="28" fill="none" stroke="#7fb0ff" strokeOpacity="0.18" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-grid" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-badge"><span className="pulse-dot" aria-hidden="true" /> Enterprise AI · Digital Transformation</p>
          <h1>
            Transforming Business Through <span className="grad-text">Intelligent Technology.</span>
          </h1>
          <p className="lede">
            We help organisations modernise operations, automate complex workflows and unlock the
            potential of artificial intelligence.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary btn-lg">
              Let&apos;s Talk Business <LuArrowRight aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn-ghost btn-lg">
              Explore Services <LuArrowDown aria-hidden="true" />
            </a>
          </div>
          <p className="hero-locale">
            <LuGlobe aria-hidden="true" /> Based in India · Serving businesses across international markets
          </p>
        </div>

        <div className="hero-visual">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
