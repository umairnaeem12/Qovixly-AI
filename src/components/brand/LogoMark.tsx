"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  className?: string;
  animate?: boolean;
  // The loose inner arcs sway gently; the </> core and ring stay still.
  orbit?: boolean;
  // Pulses of light run along the slashes, brackets and tail.
  flow?: boolean;
};

const CYAN = "var(--logo-cyan)";
const BLUE = "var(--logo-blue)";

type Stroke = { d: string; color: string; width: number };

// Traced from the final logo artwork (public/qovixly-logo-full.jpg), centred on 700,700.
const cyanSlash = "M130 920 A613 613 0 0 0 380 1220 L917 122";
const blueSlash = "M485 1277 L1022 182 A613 613 0 0 1 1270 479";
// Brackets start mid-edge, since the draw-in animation leaves a notch where a closed path begins.
const leftBracket = "M395 500 L395 423 L52 661 L52 737 L395 976 L395 832 L205 698 L395 566 Z";
const rightBracket = "M1005 500 L1005 423 L1348 661 L1348 737 L1005 976 L1005 832 L1195 698 L1005 566 Z";
const tail = "M996 985 L886 875 L787 972 L1116 1304 L1312 1304 L1139 1129 A613 613 0 0 0 1270 920";

const core: Stroke[] = [
  { d: cyanSlash, color: CYAN, width: 46 },
  { d: blueSlash, color: BLUE, width: 46 },
  { d: "M130 479 A613 613 0 0 1 830 101", color: CYAN, width: 46 },
  { d: leftBracket, color: CYAN, width: 44 },
  { d: rightBracket, color: BLUE, width: 44 },
  { d: tail, color: BLUE, width: 46 },
  { d: "M570 1299 A613 613 0 0 0 1010 1230", color: BLUE, width: 46 },
  { d: "M637 1123 A428 428 0 0 0 870 1093", color: BLUE, width: 46 },
];
const thinArcs: Stroke[] = [
  { d: "M252 440 A520 520 0 0 1 674 181", color: BLUE, width: 21 },
  { d: "M595 1211 A521 521 0 0 0 858 1195", color: BLUE, width: 21 },
  { d: "M1057 1078 A520 520 0 0 0 1152 960", color: BLUE, width: 21 },
  { d: "M1040 308 A520 520 0 0 1 1148 440", color: "currentColor", width: 24 },
  { d: "M250 965 A520 520 0 0 0 363 1094", color: "currentColor", width: 22 },
];
const innerArc: Stroke = { d: "M456 345 A428 428 0 0 1 766 277", color: BLUE, width: 46 };

const nodes = [
  { cx: 130, cy: 479, fill: CYAN },
  { cx: 1270, cy: 479, fill: BLUE },
  { cx: 1270, cy: 920, fill: BLUE },
  { cx: 130, cy: 920, fill: CYAN },
];

// Pulses leave the slashes first, then run through the brackets and out of the tail.
const flows = [
  { d: cyanSlash, delay: 1.8 },
  { d: blueSlash, delay: 1.8 },
  { d: leftBracket, delay: 2.5 },
  { d: rightBracket, delay: 2.5 },
  { d: tail, delay: 3.2 },
];

export function LogoMark({ className, animate = false, orbit = false, flow = false }: Props) {
  const reduce = useReducedMotion();
  const draw = animate && !reduce;

  const stroke = ({ d, color, width }: Stroke, i: number) =>
    draw ? (
      <motion.path
        key={d}
        d={d}
        stroke={color}
        strokeWidth={width}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      />
    ) : (
      <path key={d} d={d} stroke={color} strokeWidth={width} />
    );

  return (
    <svg viewBox="0 0 1400 1400" fill="none" className={className} aria-hidden="true">
      {core.map(stroke)}
      {nodes.map((n, i) => (
        <circle key={i} {...n} r={40} />
      ))}
      <circle cx={938} cy={87} r={35} stroke={CYAN} strokeWidth={24} />
      <circle cx={464} cy={1313} r={35} stroke={BLUE} strokeWidth={24} />
      <g className={orbit ? "qx-orbit animate-sway" : undefined}>
        {thinArcs.map((s, i) => stroke(s, i + 3))}
        <circle cx={674} cy={181} r={29} fill={BLUE} />
        <circle cx={858} cy={1195} r={29} fill={BLUE} />
      </g>
      <g className={orbit ? "qx-orbit animate-sway-rev" : undefined}>{stroke(innerArc, 4)}</g>
      {flow &&
        flows.map((f) => (
          <path
            key={f.d}
            d={f.d}
            pathLength={1}
            className="qx-flow"
            style={{ animationDelay: `${f.delay}s` }}
            stroke="#E6FBFF"
            strokeWidth={20}
          />
        ))}
    </svg>
  );
}

// Sized by font size, so callers set it with a text-* class.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="20 36 1960 262" fill="none" role="img" aria-label="Qovixly AI" className={`h-[1.25em] w-auto text-fg ${className}`}>
      <g stroke="currentColor" strokeWidth={46}>
        <path d="M71.9 72.1 A56 56 0 0 1 104 62 H200 A56 56 0 0 1 256 118 V190" />
        <path d="M58.1 85.9 A56 56 0 0 0 48 118 V215 A56 56 0 0 0 104 271 H160" />
        <path d="M371.9 260.9 A56 56 0 0 0 404 271 H500 A56 56 0 0 0 556 215 V118 A56 56 0 0 0 500 62 H404 A56 56 0 0 0 348 118 V215 A56 56 0 0 0 358.1 247.1" />
      </g>
      <path
        fill="currentColor"
        d="M233 188H279V212L275 238L233 196ZM155 248H160L205 294H155ZM182 178L298 294H233L150 210ZM595 40H650L757 294H705ZM818 40H870L771 272L745 210ZM900 40H950V60L900 106ZM900 134L950 89V294H900ZM986 40H1048L1143 166L1047 294H985L1082 166ZM1186 40H1241L1157 150L1127 110ZM1156 182L1241 294H1184L1127 220ZM1274 40H1324V226L1274 272ZM1328 249H1474V294H1282ZM1424 40H1484L1550 134L1522 177ZM1640 40H1700L1588 202V294H1538V188Z"
      />
      <path
        fill={CYAN}
        fillRule="evenodd"
        d="M1692 242L1754 93H1782L1845 242H1813L1801 211H1735L1723 242ZM1744 184H1791L1768 126ZM1872 93H1900V242H1872Z"
      />
      <path d="M1740 46 H1915 A56 56 0 0 1 1971 102 V232 A56 56 0 0 1 1915 288 H1627" stroke={CYAN} strokeWidth={12} />
    </svg>
  );
}
