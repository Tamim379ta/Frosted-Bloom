import type { CakeLook, Topping } from "@/lib/cakes";

export type TierBox = { x: number; y: number; w: number; h: number };

const DIMS: Record<number, { w: number[]; h: number[] }> = {
  1: { w: [176], h: [84] },
  2: { w: [176, 118], h: [64, 52] },
  3: { w: [184, 132, 84], h: [56, 46, 38] },
};

export function getLayout(tiers: 1 | 2 | 3) {
  const { w, h } = DIMS[tiers];
  const boxes: TierBox[] = [];
  let y = 196;
  w.forEach((width, i) => {
    boxes.push({ x: 120 - width / 2, y: y - h[i], w: width, h: h[i] });
    y -= h[i];
  });
  return { boxes, topY: y, cx: 120 };
}

export function Plate() {
  return (
    <g>
      <ellipse cx="120" cy="222" rx="36" ry="5" fill="#EBD3C3" />
      <rect x="113" y="204" width="14" height="18" fill="#EBD3C3" />
      <ellipse cx="120" cy="201" rx="108" ry="9" fill="#EBD3C3" />
      <ellipse cx="120" cy="199" rx="108" ry="9" fill="#FFF7EC" />
    </g>
  );
}

export function Tier({ box, look, index }: { box: TierBox; look: CakeLook; index: number }) {
  const { x, y, w, h } = box;
  const coat = look.drip ?? look.frosting;
  const drops = Math.max(3, Math.floor(w / 22));
  const gap = (w - 24) / (drops - 1);

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={look.sponge} />
      <rect x={x} y={y + h * 0.48} width={w} height={6} fill={look.frosting} />
      <rect x={x} y={y + h - 5} width={w} height={5} rx={2.5} fill="#000" opacity={0.07} />
      <rect x={x} y={y} width={w} height={13} rx={7} fill={coat} />
      {Array.from({ length: drops }).map((_, i) => {
        const len = Math.min(16 + ((i * 7 + index * 5) % 4) * 6, h - 10);
        return <rect key={i} x={x + 6 + i * gap} y={y + 4} width={12} height={len} rx={6} fill={coat} />;
      })}
    </g>
  );
}

const PETALS = [0, 72, 144, 216, 288];

function Flower({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <g>
      {PETALS.map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <circle key={a} cx={cx + Math.cos(rad) * r * 0.95} cy={cy + Math.sin(rad) * r * 0.95} r={r * 0.78} fill={color} />
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#F7D56B" />
    </g>
  );
}

const SPRINKLES: [number, number, number, string][] = [
  [-46, -3, 20, "#E8909F"],
  [-34, -9, -40, "#FFFFFF"],
  [-22, -2, 70, "#7A5242"],
  [-10, -8, 10, "#F7D56B"],
  [2, -3, -60, "#E8909F"],
  [14, -9, 35, "#FFFFFF"],
  [26, -2, -20, "#7A5242"],
  [38, -8, 55, "#F7D56B"],
  [48, -3, -35, "#E8909F"],
  [-28, -16, -15, "#F7D56B"],
  [6, -17, 50, "#7A5242"],
  [30, -15, -50, "#FFFFFF"],
];

export function ToppingArt({ kind, cx, y }: { kind: Topping; cx: number; y: number }) {
  switch (kind) {
    case "berries":
      return (
        <g>
          {[
            [-24, -8, 9],
            [0, -12, 10.5],
            [24, -7, 8.5],
          ].map(([dx, dy, r]) => (
            <g key={dx}>
              <circle cx={cx + dx} cy={y + dy} r={r} fill="#C23B55" />
              <circle cx={cx + dx - r * 0.3} cy={y + dy - r * 0.3} r={r * 0.22} fill="#fff" opacity={0.55} />
              <ellipse cx={cx + dx} cy={y + dy - r} rx={5} ry={2.4} fill="#5C8A4A" />
            </g>
          ))}
        </g>
      );
    case "flowers":
      return (
        <g>
          <Flower cx={cx - 26} cy={y - 6} r={7} color="#FBD0DA" />
          <Flower cx={cx + 26} cy={y - 7} r={7.5} color="#F4A6B8" />
          <Flower cx={cx} cy={y - 12} r={9} color="#F8CBD5" />
          <ellipse cx={cx - 14} cy={y - 3} rx={7} ry={3} fill="#7FA66A" transform={`rotate(-25 ${cx - 14} ${y - 3})`} />
          <ellipse cx={cx + 14} cy={y - 3} rx={7} ry={3} fill="#7FA66A" transform={`rotate(25 ${cx + 14} ${y - 3})`} />
        </g>
      );
    case "sprinkles":
      return (
        <g>
          {SPRINKLES.map(([dx, dy, rot, color], i) => (
            <rect
              key={i}
              x={cx + dx - 5}
              y={y + dy - 1.5}
              width={10}
              height={3}
              rx={1.5}
              fill={color}
              transform={`rotate(${rot} ${cx + dx} ${y + dy})`}
            />
          ))}
        </g>
      );
    case "chocolate":
      return (
        <g>
          {[
            [-20, -8, 9],
            [6, -11, 10.5],
            [28, -6, 7.5],
          ].map(([dx, dy, r]) => (
            <g key={dx}>
              <circle cx={cx + dx} cy={y + dy} r={r} fill="#3B2118" />
              <circle cx={cx + dx - r * 0.35} cy={y + dy - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.3} />
            </g>
          ))}
        </g>
      );
    case "lemon":
      return (
        <g>
          <ellipse cx={cx - 22} cy={y - 4} rx={8} ry={3} fill="#7FA66A" transform={`rotate(-20 ${cx - 22} ${y - 4})`} />
          <ellipse cx={cx + 22} cy={y - 4} rx={8} ry={3} fill="#7FA66A" transform={`rotate(20 ${cx + 22} ${y - 4})`} />
          <circle cx={cx} cy={y - 12} r={14} fill="#F7D56B" />
          <circle cx={cx} cy={y - 12} r={11} fill="#FBEB9C" />
          {PETALS.concat([36, 108, 180, 252, 324]).map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={cx}
                y1={y - 12}
                x2={cx + Math.cos(rad) * 10}
                y2={y - 12 + Math.sin(rad) * 10}
                stroke="#F7D56B"
                strokeWidth={1.4}
              />
            );
          })}
        </g>
      );
    default:
      return null;
  }
}

type Props = {
  look: CakeLook;
  className?: string;
  title?: string;
};

export default function CakeArt({ look, className, title }: Props) {
  const { boxes, topY, cx } = getLayout(look.tiers);
  return (
    <svg
      viewBox="0 0 240 230"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <Plate />
      {boxes.map((box, i) => (
        <Tier key={i} box={box} look={look} index={i} />
      ))}
      <ToppingArt kind={look.topping} cx={cx} y={topY + 1} />
    </svg>
  );
}
