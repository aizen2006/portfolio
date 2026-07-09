// 8×8 bitmap icons rendered as crisp SVG rects — the sprite set for the
// pixel theme. 'X' = filled cell.

const ICONS = {
  star: [
    "...XX...",
    "...XX...",
    "..XXXX..",
    "XXXXXXXX",
    ".XXXXXX.",
    "..XXXX..",
    ".XX..XX.",
    "........",
  ],
  heart: [
    ".XX..XX.",
    "XXXXXXXX",
    "XXXXXXXX",
    "XXXXXXXX",
    ".XXXXXX.",
    "..XXXX..",
    "...XX...",
    "........",
  ],
  bolt: [
    "...XXXX.",
    "..XXXX..",
    ".XXXX...",
    "XXXXXXX.",
    "...XXXX.",
    "..XXXX..",
    ".XXXX...",
    ".XXX....",
  ],
  gamepad: [
    "........",
    ".XXXXXX.",
    "XXXXXXXX",
    "XX.XX.XX",
    "X..XX..X",
    "XXXXXXXX",
    ".XX..XX.",
    "........",
  ],
  coin: [
    "..XXXX..",
    ".X....X.",
    "X..XX..X",
    "X..XX..X",
    "X..XX..X",
    "X..XX..X",
    ".X....X.",
    "..XXXX..",
  ],
  disk: [
    "XXXXXXX.",
    "X..X..XX",
    "X..X..XX",
    "X.....XX",
    "X.XXXX.X",
    "X.X..X.X",
    "X.X..X.X",
    "XXXXXXXX",
  ],
  arrow: [
    "........",
    "...X....",
    "...XX...",
    "XXXXXX..",
    "XXXXXXX.",
    "XXXXXX..",
    "...XX...",
    "...X....",
  ],
  flag: [
    "X.......",
    "XXXXXX..",
    "XXXXXXX.",
    "XXXXXX..",
    "XXXX....",
    "X.......",
    "X.......",
    "X.......",
  ],
  skull: [
    ".XXXXXX.",
    "XXXXXXXX",
    "XX.XX.XX",
    "XX.XX.XX",
    "XXXXXXXX",
    ".XXXXXX.",
    ".X.XX.X.",
    "........",
  ],
  sword: [
    ".....XX.",
    "....XXX.",
    "...XXX..",
    "..XXX...",
    "X.XX....",
    ".XX.....",
    "XXX.....",
    "X.X.....",
  ],
  sun: [
    "X..XX..X",
    "..XXXX..",
    ".XXXXXX.",
    "XXXXXXXX",
    "XXXXXXXX",
    ".XXXXXX.",
    "..XXXX..",
    "X..XX..X",
  ],
  moon: [
    "...XXX..",
    "..XX....",
    ".XX.....",
    ".XX.....",
    ".XX.....",
    ".XX.....",
    "..XX...X",
    "...XXXX.",
  ],
} as const;

export type PixelIconName = keyof typeof ICONS;

export function PixelIcon({
  name,
  size = 16,
  color = "currentColor",
  className,
}: {
  name: PixelIconName;
  size?: number;
  color?: string;
  className?: string;
}) {
  const map = ICONS[name];
  return (
    <svg
      viewBox="0 0 8 8"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
    >
      {map.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "X" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
          ) : null,
        ),
      )}
    </svg>
  );
}
