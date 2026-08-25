const NAVY = "#122a4d";
const CHIP_BLUE = "#2563eb";

const mapOutline =
  "M 78.6 68.9 L 78.3 77.9 L 74.0 76.0 L 74.8 86.0 L 71.2 79.5 L 70.5 73.2 L 68.2 67.2 L 62.9 59.9 L 51.5 59.4 L 52.6 64.5 L 48.7 71.5 L 43.4 68.9 L 41.6 71.2 L 38.0 69.9 L 33.2 68.7 L 31.3 58.5 L 27.0 49.1 L 29.1 41.6 L 21.4 38.2 L 24.2 33.7 L 32.0 29.1 L 23.0 22.5 L 27.4 14.0 L 37.2 19.4 L 43.2 20.0 L 44.3 28.7 L 56.2 30.4 L 67.7 30.2 L 74.9 32.3 L 69.2 42.9 L 63.6 43.6 L 59.7 50.7 L 66.6 57.1 L 68.6 49.2 L 72.0 49.1 Z";

const traces = ["M 50 39 L 66 30", "M 39 50 L 30 48", "M 50 61 L 35 66", "M 61 50 L 66 57"];

const nodes = [
  { cx: 66, cy: 30 },
  { cx: 30, cy: 48 },
  { cx: 35, cy: 66 },
  { cx: 66, cy: 57 },
];

export function BssLogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d={mapOutline}
        fill="none"
        stroke={NAVY}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="none" stroke={NAVY} strokeWidth="1.6" strokeLinecap="round">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill={NAVY}>
        {nodes.map((node) => (
          <circle key={`${node.cx}-${node.cy}`} cx={node.cx} cy={node.cy} r="1.8" />
        ))}
      </g>
      <g>
        <rect
          x="39"
          y="39"
          width="22"
          height="22"
          rx="4.5"
          fill="#ffffff"
          stroke={CHIP_BLUE}
          strokeWidth="2.5"
        />
        <rect x="43.5" y="43.5" width="13" height="13" rx="2.5" fill={NAVY} />
        <g stroke={CHIP_BLUE} strokeWidth="2.2" strokeLinecap="round">
          <path d="M 46 39 V 35.6" />
          <path d="M 50 39 V 35.6" />
          <path d="M 54 39 V 35.6" />
          <path d="M 46 61 V 64.4" />
          <path d="M 50 61 V 64.4" />
          <path d="M 54 61 V 64.4" />
          <path d="M 39 46 H 35.6" />
          <path d="M 39 50 H 35.6" />
          <path d="M 39 54 H 35.6" />
          <path d="M 61 46 H 64.4" />
          <path d="M 61 50 H 64.4" />
          <path d="M 61 54 H 64.4" />
        </g>
      </g>
    </svg>
  );
}
