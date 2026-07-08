const edges = [
  "M44 160 L164 160", // ingress → core
  "M180 144 L180 88", // core → svc
  "M180 176 L180 232", // core → queue
  "M196 152 L262 152 L262 112 L314 112", // core → store
  "M196 168 L262 168 L262 208 L314 208", // core → telemetry
  "M196 72 L330 72 L330 96", // svc → store
];

// Pulses: rare, slow events travelling the edges (hidden under reduced motion)
const pulses = [
  { path: edges[0], dur: "7s", begin: "0s" },
  { path: edges[3], dur: "9s", begin: "2.5s" },
  { path: edges[2], dur: "11s", begin: "5s" },
  { path: edges[4], dur: "10s", begin: "7.5s" },
];

function Node({
  x,
  y,
  size = 12,
  label,
  labelDy = 22,
}: {
  x: number;
  y: number;
  size?: number;
  label: string;
  labelDy?: number;
}) {
  return (
    <g>
      <rect
        x={x - size / 2}
        y={y - size / 2}
        width={size}
        height={size}
        className="fill-surface stroke-muted/60"
        strokeWidth="1"
      />
      <text
        x={x}
        y={y + labelDy}
        textAnchor="middle"
        className="fill-muted font-mono"
        fontSize="9"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Abstract system schematic: nodes, edges and travelling pulses.
 * Pure SVG + SMIL — no JS, and pulses disappear under prefers-reduced-motion.
 */
export function HeroSchematic() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="Abstract diagram of connected services with signals travelling between them"
      className="w-full max-w-md"
    >
      {edges.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          className="stroke-line"
          strokeWidth="1"
        />
      ))}

      <Node x={36} y={160} label="ingress" />
      <Node x={180} y={72} label="svc" labelDy={-14} />
      <Node x={180} y={248} label="queue" />
      <Node x={330} y={112} label="store" labelDy={-14} />
      <Node x={330} y={208} label="signals" />

      {/* Core node with heartbeat */}
      <g>
        <rect
          x={171}
          y={151}
          width={18}
          height={18}
          className="fill-surface stroke-accent/70"
          strokeWidth="1"
        />
        <circle
          cx={180}
          cy={160}
          r={2.5}
          className="fill-accent [animation:heartbeat_3s_ease-in-out_infinite] motion-reduce:[animation:none]"
        />
        <text
          x={180}
          y={186}
          textAnchor="middle"
          className="fill-muted font-mono"
          fontSize="9"
        >
          core
        </text>
      </g>

      <g className="motion-reduce:hidden">
        {pulses.map((pulse) => (
          <circle key={pulse.path} r="2.5" className="fill-accent">
            <animateMotion
              dur={pulse.dur}
              begin={pulse.begin}
              repeatCount="indefinite"
              path={pulse.path}
            />
          </circle>
        ))}
      </g>
    </svg>
  );
}
