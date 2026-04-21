import type { Decoration } from '@/types';

interface DecorationSymbolProps {
  decoration: Decoration;
  scale: number;
  offsetX: number;
  offsetY: number;
}

export function DecorationSymbol({
  decoration,
  scale,
  offsetX,
  offsetY,
}: DecorationSymbolProps) {
  const cx = decoration.x * scale + offsetX;
  const cy = decoration.y * scale + offsetY;
  const size = scale * 0.8;

  if (decoration.type === 'plus') {
    return (
      <g opacity="0.5">
        <line
          x1={cx - size / 2}
          y1={cy}
          x2={cx + size / 2}
          y2={cy}
          stroke="#1F3A73"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <line
          x1={cx}
          y1={cy - size / 2}
          x2={cx}
          y2={cy + size / 2}
          stroke="#1F3A73"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (decoration.type === 'equals') {
    return (
      <g opacity="0.5">
        <line
          x1={cx - size / 2}
          y1={cy - size / 3}
          x2={cx + size / 2}
          y2={cy - size / 3}
          stroke="#1F3A73"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <line
          x1={cx - size / 2}
          y1={cy + size / 3}
          x2={cx + size / 2}
          y2={cy + size / 3}
          stroke="#1F3A73"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
    );
  }

  return null;
}
