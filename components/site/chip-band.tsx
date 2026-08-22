import { getAllWings } from "@/lib/content";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

const traceClass = "stroke-current text-slate-400/70";

const nodes = [
  { label: "Research", pad: { x: 128, y: 36 }, trace: "M 268 110 V 88 L 216 36 H 140" },
  { label: "Education", pad: { x: 512, y: 36 }, trace: "M 372 110 V 88 L 424 36 H 500" },
  { label: "Industry", pad: { x: 540, y: 210 }, trace: "M 420 210 H 528" },
  { label: "Policy", pad: { x: 512, y: 384 }, trace: "M 372 310 V 332 L 424 384 H 500" },
  { label: "Knowledge", pad: { x: 128, y: 384 }, trace: "M 268 310 V 332 L 216 384 H 140" },
] as const;

const pins = {
  top: [252, 292, 332, 372],
  bottom: [252, 292, 332, 372],
  left: [142, 182, 222, 262],
  right: [142, 182, 222, 262],
} as const;

async function ChipSvg() {
  const wings = await getAllWings();
  const divisionCount = wings.reduce((total, wing) => total + wing.divisions.length, 0);
  const wingLabels = nodes.map(
    (node, index) => wings[index]?.title.split(/[\s,]+/)[0] ?? node.label,
  );

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <svg
        viewBox="0 0 640 420"
        role="img"
        aria-label="Animated diagram of the Bangladesh Semiconductor Society chip connecting its five wings"
        className="bss-chip-visual relative w-full"
      >
        <title>Bangladesh Semiconductor Society semiconductor ecosystem</title>
        <desc>Five connected society wings route into a central BSS semiconductor chip.</desc>
        <defs>
          <pattern id="bss-die-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 H 0 V 26" fill="none" strokeWidth="1" className={traceClass} />
          </pattern>
          <clipPath id="bss-wafer-clip">
            <circle cx="320" cy="210" r="186" />
          </clipPath>
        </defs>

        <circle
          cx="320"
          cy="210"
          r="186"
          fill="url(#bss-die-grid)"
          opacity="0.3"
          clipPath="url(#bss-wafer-clip)"
          className="bss-chip-grid"
        />
        <circle
          cx="320"
          cy="210"
          r="186"
          fill="none"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          className={`${traceClass} bss-chip-orbit`}
        />
        <circle cx="320" cy="210" r="186" fill="none" strokeWidth="1" className="stroke-current text-slate-300" />
        <circle cx="320" cy="24" r="3" className="bss-chip-terminal fill-current text-slate-400" />
        <circle cx="320" cy="396" r="3" className="bss-chip-terminal fill-current text-slate-400" />

        {nodes.map((node, index) => (
          <g key={node.label} className={`bss-chip-node bss-chip-node-${index}`}>
            <path d={node.trace} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${traceClass} bss-chip-trace`} />
            <circle cx={node.pad.x + 6} cy={node.pad.y} r="4" className="bss-chip-pad fill-current text-slate-500" />
            <rect
              x={node.pad.x - 6}
              y={node.pad.y - 6}
              width="12"
              height="12"
              rx="2.5"
              fill="none"
              strokeWidth="2"
              className="bss-chip-pad-outline stroke-current text-violet-500"
            />
            <text
              x={index === 2 ? node.pad.x - 14 : node.pad.x + 6}
              y={index === 0 || index === 1 ? node.pad.y - 14 : node.pad.y + 28}
              textAnchor={index === 2 ? "end" : index === 0 || index === 1 ? "middle" : "middle"}
              fontSize="15"
              fontWeight="700"
              letterSpacing="0.04em"
              className="bss-chip-label fill-current text-slate-600"
            >
              {wingLabels[index]}
            </text>
          </g>
        ))}

        <g aria-hidden="true">
          <circle cx="188" cy="64" r="3" className="bss-chip-signal bss-chip-signal-0 fill-current text-violet-500" />
          <circle cx="452" cy="64" r="3" className="bss-chip-signal bss-chip-signal-1 fill-current text-blue-500" />
          <circle cx="474" cy="210" r="3" className="bss-chip-signal bss-chip-signal-2 fill-current text-violet-500" />
          <circle cx="452" cy="356" r="3" className="bss-chip-signal bss-chip-signal-3 fill-current text-blue-500" />
          <circle cx="188" cy="356" r="3" className="bss-chip-signal bss-chip-signal-4 fill-current text-violet-500" />
        </g>

        <g>
          {pins.top.map((x) => (
            <path key={`t-${x}`} d={`M ${x} 110 V 96`} strokeWidth="3" strokeLinecap="round" className={`${traceClass} bss-chip-pin`} stroke="currentColor" fill="none" />
          ))}
          {pins.bottom.map((x) => (
            <path key={`b-${x}`} d={`M ${x} 310 V 324`} strokeWidth="3" strokeLinecap="round" className={`${traceClass} bss-chip-pin`} stroke="currentColor" fill="none" />
          ))}
          {pins.left.map((y) => (
            <path key={`l-${y}`} d={`M 220 ${y} H 206`} strokeWidth="3" strokeLinecap="round" className={`${traceClass} bss-chip-pin`} stroke="currentColor" fill="none" />
          ))}
          {pins.right.map((y) => (
            <path key={`r-${y}`} d={`M 420 ${y} H 434`} strokeWidth="3" strokeLinecap="round" className={`${traceClass} bss-chip-pin`} stroke="currentColor" fill="none" />
          ))}
        </g>

        <g className="bss-chip-core">
          <rect
            x="220"
            y="110"
            width="200"
            height="200"
            rx="18"
            strokeWidth="2"
            className="fill-slate-50 stroke-current text-slate-400"
          />
          <rect x="228" y="118" width="184" height="184" rx="14" fill="none" strokeWidth="1" className="bss-chip-die-ring stroke-current text-violet-500/30" />
          <circle cx="238" cy="128" r="3" className="fill-current text-slate-400" />
          <circle cx="402" cy="128" r="3" className="fill-current text-slate-400" />
          <circle cx="238" cy="292" r="3" className="fill-current text-slate-400" />
          <circle cx="402" cy="292" r="3" className="fill-current text-slate-400" />

          <rect
            x="272"
            y="162"
            width="96"
            height="96"
            rx="10"
            fill="none"
            strokeWidth="2"
            className="stroke-current text-violet-500"
          />
          <g className="stroke-current text-violet-500/50" fill="none" strokeWidth="1.5">
            <path d="M 296 162 V 258 M 320 162 V 258 M 344 162 V 258" />
            <path d="M 272 186 H 368 M 272 210 H 368 M 272 234 H 368" />
          </g>
          <rect x="272" y="162" width="96" height="96" rx="10" className="fill-violet-500/10" />
          <rect x="272" y="162" width="96" height="3" rx="1.5" className="bss-chip-scan fill-violet-500/70" />
          <circle cx="320" cy="210" r="49" fill="none" strokeWidth="1" className="bss-chip-core-pulse stroke-current text-violet-400/40" />

          <text
            x="320"
            y="217"
            textAnchor="middle"
            fontSize="22"
            fontWeight="800"
            letterSpacing="0.12em"
            className="fill-current font-mono text-slate-800"
          >
            BSS
          </text>
        </g>
      </svg>

      <div className="relative mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase sm:text-xs">
        <span>{wings.length} wings</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-violet-500/60" />
        <span>{divisionCount} divisions</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-violet-500/60" />
        <span>1 national community</span>
      </div>
    </div>
  );
}

export async function ChipBand() {
  return (
    <section aria-label="The society ecosystem at a glance" className="border-t border-border bg-white py-14 sm:py-16">
      <Container>
        <Reveal>
          <p className="text-center text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">
            One society, five connected wings
          </p>
          <div className="mt-6">
            <ChipSvg />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
