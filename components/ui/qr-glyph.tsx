import { cn } from "@/lib/utils";

/**
 * A small, deterministic QR-like glyph.
 * It is decorative sample data, not a scannable code.
 */
export function QrGlyph({ className }: { className?: string }) {
  const size = 21;
  const origins = [
    [0, 0],
    [14, 0],
    [0, 14],
  ];

  function finder(x: number, y: number) {
    for (const [ox, oy] of origins) {
      const lx = x - ox;
      const ly = y - oy;
      if (lx >= 0 && lx < 7 && ly >= 0 && ly < 7) {
        const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const center = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        return { inZone: true, dark: border || center };
      }
    }
    return { inZone: false, dark: false };
  }

  const cells: Array<{ x: number; y: number }> = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const zone = finder(x, y);
      if (zone.inZone) {
        if (zone.dark) cells.push({ x, y });
        continue;
      }
      const seed = (x * 13 + y * 7 + x * y * 3) % 11;
      if (seed < 5) cells.push({ x, y });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={cn("text-ink", className)}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="1"
          height="1"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
