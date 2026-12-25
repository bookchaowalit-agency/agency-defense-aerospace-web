import { site } from '@/lib/site';

// Defense & Aerospace identity (DESIGN.md "Identity"): a mission brief. The mark is a mission
// stamp — a notched patch with a delta wing climbing along an orbit arc. The enclosure is a
// mission plot: range rings, bearing ticks, a climb trajectory with waypoints and a dashed
// authorization boundary. Decorative only: no real places, systems or capabilities.

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} def-mark`} viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">
      <path d="M8 2h28l6 6v20L22 42 2 28V8Z" className="def-mark-patch" />
      <path d="M8 31 C14 16 28 10 38 12" className="def-mark-orbit" />
      <path d="M22 9 L29 26 L22 22 L15 26 Z" className="def-mark-wing" />
      <path d="M6 6h6M6 6v6M38 6h-6M38 6v6" className="def-mark-corner" />
    </svg>
  );
}

const CX = 170;
const CY = 220;

export function HeroArt() {
  const scope = site.scopeLabels.slice(0, 4);
  const ticks = Array.from({ length: 36 }, (_, index) => index * 10);
  const waypoints = [
    { x: 205, y: 168 },
    { x: 262, y: 132 },
    { x: 360, y: 101 },
    { x: 446, y: 88 },
  ];
  return (
    <div className="def-art" aria-hidden="true">
      <svg viewBox="0 0 640 400" role="presentation" focusable="false">
        <rect x="1" y="1" width="638" height="398" className="def-plot" />
        {Array.from({ length: 15 }, (_, index) => <path key={`v${index}`} d={`M${index * 44 + 22} 0 V400`} className="def-grid" />)}
        {Array.from({ length: 9 }, (_, index) => <path key={`h${index}`} d={`M0 ${index * 44 + 24} H640`} className="def-grid" />)}

        {/* Range rings and bearing ticks around the launch point. */}
        {[60, 120, 180].map((r) => <circle key={r} cx={CX} cy={CY} r={r} className="def-ring" />)}
        {ticks.map((deg) => {
          const a = (deg * Math.PI) / 180;
          const r1 = deg % 30 ? 184 : 176;
          return <path key={deg} d={`M${(CX + r1 * Math.cos(a)).toFixed(1)} ${(CY + r1 * Math.sin(a)).toFixed(1)} L${(CX + 192 * Math.cos(a)).toFixed(1)} ${(CY + 192 * Math.sin(a)).toFixed(1)}`} className="def-tick" />;
        })}
        <text x={CX} y={CY - 200} textAnchor="middle" className="def-text def-text-strong">N</text>

        {/* Authorization boundary. */}
        <path d="M110 300 L120 160 L230 50 L560 36 L600 140 L420 200 L260 310 Z" className="def-boundary" />
        <text x="268" y="300" className="def-text">AUTHORIZATION BOUNDARY</text>

        {/* Climb trajectory and waypoints, labelled with the scope. */}
        <path d={`M${CX} ${CY} C185 190 220 150 290 124 S420 88 630 72`} className="def-track" />
        {waypoints.map((point, index) => (
          <g key={point.x} transform={`translate(${point.x} ${point.y})`}>
            <path d="M0 -9 L9 0 L0 9 L-9 0 Z" className="def-wp" />
            <text x="12" y={index === 3 ? -40 : 26} className="def-text">{`WP-${index + 1}`}</text>
            {scope[index] ? <text x="12" y={index === 3 ? -22 : 44} className="def-text def-text-strong">{scope[index]}</text> : null}
          </g>
        ))}
        <circle cx={CX} cy={CY} r="5" className="def-origin" />

        {/* Stamp in the corner. */}
        <g transform="translate(470 270)">
          <rect width="150" height="96" className="def-stamp" />
          <rect x="6" y="6" width="138" height="84" className="def-stamp-inner" />
          <text x="75" y="42" textAnchor="middle" className="def-stamp-text">MISSION</text>
          <text x="75" y="64" textAnchor="middle" className="def-stamp-text">ASSURANCE</text>
        </g>
      </svg>
      {/* Phones hide the text inside the plot, so the waypoints are named here. */}
      <ol className="def-wp-list">
        {site.scopeLabels.slice(0, 4).map((label, index) => <li key={label}><span>{`WP-${index + 1}`}</span>{label}</li>)}
      </ol>
    </div>
  );
}
