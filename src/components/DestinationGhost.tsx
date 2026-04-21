interface DestinationGhostProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  onClick: () => void;
}

export function DestinationGhost({ x1, y1, x2, y2, onClick }: DestinationGhostProps) {
  return (
    <g onClick={onClick} className="cursor-pointer group">
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#F4A261"
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="6 4"
        opacity={0.6}
        className="animate-pulse-soft group-hover:opacity-100"
      />
      <circle cx={x1} cy={y1} r={6} fill="none" stroke="#F4A261" strokeWidth={1.5} strokeDasharray="2 2" opacity={0.8} />
      <circle cx={x2} cy={y2} r={6} fill="none" stroke="#F4A261" strokeWidth={1.5} strokeDasharray="2 2" opacity={0.8} />
      {/* Invisible hit area */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="transparent"
        strokeWidth={32}
        strokeLinecap="round"
      />
    </g>
  );
}
