import { motion } from 'framer-motion';
import type { Qtip as QtipType } from '@/types';

interface QtipProps {
  qtip: QtipType;
  scale: number;
  offsetX: number;
  offsetY: number;
  selected: boolean;
  locked: boolean;
  solved: boolean;
  onSelect: (id: string) => void;
}

export function Qtip({
  qtip,
  scale,
  offsetX,
  offsetY,
  selected,
  locked,
  solved,
  onSelect,
}: QtipProps) {
  const sx1 = qtip.x1 * scale + offsetX;
  const sy1 = qtip.y1 * scale + offsetY;
  const sx2 = qtip.x2 * scale + offsetX;
  const sy2 = qtip.y2 * scale + offsetY;

  const stickColor = selected ? '#F4A261' : solved ? '#7FB069' : '#E8D5B7';
  const cottonColor = selected ? '#FFFFFF' : solved ? '#F0F7E8' : '#FFFDF7';
  const strokeColor = selected ? '#E89654' : solved ? '#6BA057' : '#D4C4A0';
  const stickWidth = selected ? 6 : 5;
  const cottonR = selected ? 7 : 6;

  return (
    <motion.g
      animate={{
        x: 0,
        y: 0,
      }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      style={{
        cursor: locked ? 'default' : 'pointer',
        filter: selected
          ? 'drop-shadow(0 4px 8px rgba(244, 162, 97, 0.45))'
          : 'drop-shadow(0 2px 3px rgba(31, 58, 115, 0.15))',
      }}
      onClick={() => !locked && onSelect(qtip.id)}
    >
      <motion.line
        x1={sx1}
        y1={sy1}
        x2={sx2}
        y2={sy2}
        stroke={stickColor}
        strokeWidth={stickWidth}
        strokeLinecap="round"
        initial={false}
        animate={{ x1: sx1, y1: sy1, x2: sx2, y2: sy2 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      />
      <motion.circle
        cx={sx1}
        cy={sy1}
        r={cottonR}
        fill={cottonColor}
        stroke={strokeColor}
        strokeWidth={0.8}
        initial={false}
        animate={{ cx: sx1, cy: sy1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      />
      <motion.circle
        cx={sx2}
        cy={sy2}
        r={cottonR}
        fill={cottonColor}
        stroke={strokeColor}
        strokeWidth={0.8}
        initial={false}
        animate={{ cx: sx2, cy: sy2 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      />
      {/* Invisible hit area for easier tapping */}
      <line
        x1={sx1}
        y1={sy1}
        x2={sx2}
        y2={sy2}
        stroke="transparent"
        strokeWidth={24}
        strokeLinecap="round"
      />
    </motion.g>
  );
}
