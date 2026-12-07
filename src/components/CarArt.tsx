import { useId } from "react";
import type { BodyType } from "@/lib/data";

type Props = { body: BodyType; color: string; className?: string };

/** Original vector car illustrations (side view, facing right). */
export default function CarArt({ body, color, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const gBody = `b${uid}`;
  const gGlass = `g${uid}`;

  const wheels = body === "sedan" ? [96, 306] : body === "suv" ? [98, 304] : [92, 310];
  const r = body === "sedan" ? 24 : 25;

  const shapes = {
    sedan: {
      body: "M18 118 C18 104 26 99 44 96 L96 90 C118 66 150 52 198 52 C246 52 282 64 304 88 L352 94 C374 98 384 106 384 120 L384 128 C384 132 380 134 376 134 L26 134 C21 134 18 131 18 126 Z",
      glass: ["M112 90 C130 68 156 60 196 60 L196 90 Z", "M206 60 C244 60 272 68 292 90 L206 90 Z"],
      door: "M201 62 V122",
      light: "M352 100 L376 104 C380 105 381 110 378 112 L356 110 Z",
      line: "M40 102 C120 96 280 96 350 102",
    },
    suv: {
      body: "M18 112 C18 98 24 92 40 90 L84 86 L112 52 C118 44 126 40 136 40 L276 40 C288 40 296 44 304 54 L330 88 L356 92 C374 96 384 104 384 118 L384 128 C384 132 380 134 376 134 L26 134 C21 134 18 131 18 126 Z",
      glass: ["M118 84 L134 52 L196 52 L196 84 Z", "M206 52 L274 52 C280 52 284 55 288 60 L308 84 L206 84 Z"],
      door: "M201 54 V122",
      light: "M356 98 L378 102 C382 103 383 109 380 111 L360 109 Z",
      line: "M36 98 C120 93 280 93 352 98",
    },
    van: {
      body: "M18 118 L18 52 C18 42 24 38 34 38 L292 38 C302 38 308 42 314 50 L344 88 L366 94 C378 98 384 106 384 118 L384 128 C384 132 380 134 376 134 L26 134 C21 134 18 131 18 126 Z",
      glass: ["M30 50 H120 V84 H30 Z", "M130 50 H206 V84 H130 Z", "M216 50 H288 C292 50 295 52 298 56 L322 84 H216 Z"],
      door: "M125 50 V122 M211 50 V122",
      light: "M360 100 L378 104 C382 105 383 111 380 113 L364 111 Z",
      line: "M30 98 C120 94 280 94 350 98",
    },
  }[body];

  return (
    <svg viewBox="0 0 400 165" className={className} role="img" aria-label={`${body} illustration`}>
      <defs>
        <linearGradient id={gBody} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".16" />
        </linearGradient>
        <linearGradient id={gGlass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#56657a" />
          <stop offset="1" stopColor="#1a212b" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="146" rx="190" ry="9" fill="#000" opacity=".14" />
      <path d={shapes.body} fill={color} />
      <path d={shapes.body} fill={`url(#${gBody})`} />
      {shapes.glass.map((d, i) => (
        <path key={i} d={d} fill={`url(#${gGlass})`} />
      ))}
      <path d={shapes.door} stroke="#000" strokeOpacity=".18" strokeWidth="1.5" fill="none" />
      <path d={shapes.line} stroke="#fff" strokeOpacity=".4" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d={shapes.light} fill="#FFF3B8" />
      <rect x="18" y="98" width="9" height="9" rx="3" fill="#E5484D" />
      <rect x="22" y="116" width="360" height="5" rx="2.5" fill="#000" opacity=".1" />
      {wheels.map((cx) => (
        <g key={cx}>
          <path d={`M${cx - r - 6} 124 a${r + 6} ${r + 6} 0 0 1 ${(r + 6) * 2} 0 Z`} fill="#121216" />
          <circle cx={cx} cy="124" r={r} fill="#1a1a1f" />
          <circle cx={cx} cy="124" r={r - 9} fill="#dfe1e6" />
          <circle cx={cx} cy="124" r={r - 9} fill="none" stroke="#9a9da6" strokeWidth="1.5" />
          {[0, 72, 144, 216, 288].map((a) => (
            <line
              key={a}
              x1={cx}
              y1="124"
              x2={cx + Math.cos((a * Math.PI) / 180) * (r - 10)}
              y2={124 + Math.sin((a * Math.PI) / 180) * (r - 10)}
              stroke="#8d9099"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
          <circle cx={cx} cy="124" r="3.5" fill="#6b6e77" />
        </g>
      ))}
    </svg>
  );
}
