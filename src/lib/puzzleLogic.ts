import type { Qtip, Level } from '@/types';

const TOLERANCE = 0.5;

export function matchesTarget(
  qtip: { x1: number; y1: number; x2: number; y2: number },
  target: { x1: number; y1: number; x2: number; y2: number },
  tol: number = TOLERANCE
): boolean {
  const match1 =
    Math.abs(qtip.x1 - target.x1) < tol &&
    Math.abs(qtip.y1 - target.y1) < tol &&
    Math.abs(qtip.x2 - target.x2) < tol &&
    Math.abs(qtip.y2 - target.y2) < tol;
  const match2 =
    Math.abs(qtip.x1 - target.x2) < tol &&
    Math.abs(qtip.y1 - target.y2) < tol &&
    Math.abs(qtip.x2 - target.x1) < tol &&
    Math.abs(qtip.y2 - target.y1) < tol;
  return match1 || match2;
}

export function isLevelSolved(qtips: Qtip[], level: Level): boolean {
  const movedQtip = qtips.find((q) => q.id === level.solution.movedId);
  if (!movedQtip) return false;

  if (!matchesTarget(movedQtip, level.solution.newPos)) return false;

  // All other qtips must remain in their original positions
  for (const q of qtips) {
    if (q.id === level.solution.movedId) continue;
    const original = level.qtips.find((oq) => oq.id === q.id);
    if (!original) return false;
    if (!matchesTarget(q, original)) return false;
  }

  return true;
}

export function computeBoardBounds(qtips: Qtip[], level: Level) {
  const allX = qtips.flatMap((q) => [q.x1, q.x2]);
  const allY = qtips.flatMap((q) => [q.y1, q.y2]);
  const sol = level.solution.newPos;

  const minX = Math.min(...allX, sol.x1, sol.x2) - 2;
  const maxX = Math.max(...allX, sol.x1, sol.x2) + 2;
  const minY = Math.min(...allY, sol.y1, sol.y2) - 2;
  const maxY = Math.max(...allY, sol.y1, sol.y2) + 2;

  return { minX, maxX, minY, maxY };
}
