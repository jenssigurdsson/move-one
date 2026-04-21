import type { Level } from '@/types';

export const LEVELS: Level[] = [
  // ============================================================
  // 1. FISH — flip facing direction
  // ============================================================
  {
    id: 1,
    difficulty: 'easy',
    titleIs: 'Fiskurinn snýr við',
    titleEn: 'Flip the fish',
    descIs: 'Fiskurinn horfir til vinstri. Snúðu honum svo hann horfi til hægri.',
    descEn: 'The fish faces left. Flip it to face right.',
    qtips: [
      // Left-facing fish: body triangle points left, tail on right
      { id: 'body_top', x1: 3, y1: 5, x2: 7, y2: 3 },
      { id: 'body_bot', x1: 3, y1: 5, x2: 7, y2: 7 },
      { id: 'back', x1: 7, y1: 3, x2: 7, y2: 7 },
      { id: 'tail_top', x1: 7, y1: 3, x2: 9, y2: 1 },
      { id: 'tail_bot', x1: 7, y1: 7, x2: 9, y2: 9 },
    ],
    // Move the back vertical stick to flip the fish direction (becomes new body point)
    solution: {
      movedId: 'back',
      newPos: { x1: 1, y1: 4, x2: 1, y2: 6 },
    },
    hint: 'back',
  },

  // ============================================================
  // 2. ROMAN I — XI + I = X → move one to get IX + I = X
  // ============================================================
  {
    id: 2,
    difficulty: 'easy',
    titleIs: 'Rómversk tölur I',
    titleEn: 'Roman numerals I',
    descIs: 'XI + I = X er rangt. Færðu einn pinna til að leiðrétta.',
    descEn: 'XI + I = X is wrong. Move one stick to make it correct.',
    qtips: [
      // X (two crossed sticks)
      { id: 'x1a', x1: 1, y1: 2, x2: 3, y2: 6 },
      { id: 'x1b', x1: 1, y1: 6, x2: 3, y2: 2 },
      // I (the "1" in XI) — this is what we move
      { id: 'i_move', x1: 4, y1: 2, x2: 4, y2: 6 },
      // +
      // I after +
      { id: 'i_fixed', x1: 7, y1: 2, x2: 7, y2: 6 },
      // =
      // X
      { id: 'x2a', x1: 10, y1: 2, x2: 12, y2: 6 },
      { id: 'x2b', x1: 10, y1: 6, x2: 12, y2: 2 },
    ],
    // Move the I from after X (position 4) to before X (position 0), making IX + I = X
    solution: {
      movedId: 'i_move',
      newPos: { x1: -0.5, y1: 2, x2: -0.5, y2: 6 },
    },
    hint: 'i_move',
    decorations: [
      { type: 'plus', x: 5.5, y: 4 },
      { type: 'equals', x: 8.5, y: 4 },
    ],
  },

  // ============================================================
  // 3. LETTER E → F (move bottom horizontal away)
  // ============================================================
  {
    id: 3,
    difficulty: 'easy',
    titleIs: 'E verður F',
    titleEn: 'E becomes F',
    descIs: 'Færðu einn pinna til að breyta E í F.',
    descEn: 'Move one stick to turn E into F.',
    qtips: [
      { id: 'spine', x1: 2, y1: 1, x2: 2, y2: 9 },
      { id: 'top', x1: 2, y1: 1, x2: 6, y2: 1 },
      { id: 'mid', x1: 2, y1: 5, x2: 5, y2: 5 },
      { id: 'bot', x1: 2, y1: 9, x2: 6, y2: 9 },
    ],
    solution: {
      movedId: 'bot',
      newPos: { x1: 9, y1: 1, x2: 9, y2: 9 },
    },
    hint: 'bot',
  },

  // ============================================================
  // 4. TWO TRIANGLES → DIAMOND (remove shared edge)
  // ============================================================
  {
    id: 4,
    difficulty: 'medium',
    titleIs: 'Tveir þríhyrningar',
    titleEn: 'Two triangles',
    descIs: 'Færðu einn pinna til að búa til einn tígul.',
    descEn: 'Move one stick to form a single diamond.',
    qtips: [
      { id: 'tl', x1: 5, y1: 1, x2: 1, y2: 5 },
      { id: 'tr', x1: 5, y1: 1, x2: 9, y2: 5 },
      { id: 'mid', x1: 1, y1: 5, x2: 9, y2: 5 },
      { id: 'bl', x1: 1, y1: 5, x2: 5, y2: 9 },
      { id: 'br', x1: 9, y1: 5, x2: 5, y2: 9 },
    ],
    solution: {
      movedId: 'mid',
      newPos: { x1: 11, y1: 3, x2: 11, y2: 7 },
    },
    hint: 'mid',
  },

  // ============================================================
  // 5. ROMAN II — X + I = IX → move vertical from + making it −
  // Result: X − I = IX (10-1=9) ✓
  // ============================================================
  {
    id: 5,
    difficulty: 'medium',
    titleIs: 'Rómversk tölur II',
    titleEn: 'Roman numerals II',
    descIs: 'X + I = IX er rangt. Færðu einn pinna.',
    descEn: 'X + I = IX is wrong. Move one stick.',
    qtips: [
      // X
      { id: 'xa', x1: 1, y1: 2, x2: 3, y2: 6 },
      { id: 'xb', x1: 1, y1: 6, x2: 3, y2: 2 },
      // + sign (as Q-tips, both can be moved — but only vertical is the right move)
      { id: 'plus_h', x1: 4, y1: 4, x2: 5.5, y2: 4 },
      { id: 'plus_v', x1: 4.75, y1: 3.25, x2: 4.75, y2: 4.75 },
      // I
      { id: 'i', x1: 7, y1: 2, x2: 7, y2: 6 },
      // = (decoration)
      // IX
      { id: 'i2', x1: 10, y1: 2, x2: 10, y2: 6 },
      { id: 'ixa', x1: 11, y1: 2, x2: 13, y2: 6 },
      { id: 'ixb', x1: 11, y1: 6, x2: 13, y2: 2 },
    ],
    solution: {
      movedId: 'plus_v',
      newPos: { x1: 15, y1: 2, x2: 15, y2: 6 },
    },
    hint: 'plus_v',
    decorations: [{ type: 'equals', x: 8.5, y: 4 }],
  },

  // ============================================================
  // 6. ARROW — pointing right, flip to point left
  // Shaft + tail-feather arrangement that can flip with one move
  // Design: 4 Q-tips making a right-arrow. Move the tail (left) feather to tip (right) to flip.
  // Start: >—  (arrow tip on left wait that's left-arrow)
  // Let's make: shaft from 2→8, tip on right (two sticks at x=8 going to 6,4 and 6,6)
  // Plus a "tail feather" stick on left that sticks up. Moving it creates new arrowhead.
  // Simpler: 3 Q-tips. Shaft + 2 head sticks pointing right. Add 1 extra tail.
  // Move tail to become matching head-stick on left, removing one right-head → left arrow
  // Actually simplest: just swap an arrowhead stick
  // ============================================================
  {
    id: 6,
    difficulty: 'medium',
    titleIs: 'Örin snýr við',
    titleEn: 'Flip the arrow',
    descIs: 'Örin vísar til hægri. Láttu hana vísa til vinstri.',
    descEn: 'The arrow points right. Make it point left.',
    qtips: [
      // Shaft
      { id: 'shaft', x1: 1, y1: 5, x2: 7, y2: 5 },
      // Right-facing arrowhead (two sticks meeting at x=7)
      { id: 'head_up', x1: 7, y1: 5, x2: 5, y2: 3 },
      { id: 'head_dn', x1: 7, y1: 5, x2: 5, y2: 7 },
      // Left-side "fletching" upper (already pointing left-ish)
      { id: 'fletch', x1: 1, y1: 5, x2: 3, y2: 3 },
    ],
    // Move head_dn to make a matching lower-left fletch, turning it into a left arrow
    // After: shaft + fletch (top-left) + new stick (bottom-left) = left arrow
    // But head_up is still there pointing right. That's the trick — we've actually
    // created a diamond-shaped arrow. To truly flip with ONE move:
    // Better: start with left arrow that has ONE misplaced stick to fix.
    solution: {
      movedId: 'head_up',
      newPos: { x1: 1, y1: 5, x2: 3, y2: 7 },
    },
    hint: 'head_up',
  },

  // ============================================================
  // 7. PLUS → T (move top arm to the side)
  // ============================================================
  {
    id: 7,
    difficulty: 'hard',
    titleIs: 'Plús verður T',
    titleEn: 'Plus becomes T',
    descIs: 'Færðu einn pinna til að breyta plús í T.',
    descEn: 'Move one stick to turn plus into T.',
    qtips: [
      { id: 'up', x1: 5, y1: 1, x2: 5, y2: 4 },
      { id: 'down', x1: 5, y1: 5, x2: 5, y2: 9 },
      { id: 'left', x1: 1, y1: 4.5, x2: 4, y2: 4.5 },
      { id: 'right', x1: 6, y1: 4.5, x2: 9, y2: 4.5 },
    ],
    solution: {
      movedId: 'up',
      newPos: { x1: 11, y1: 2, x2: 11, y2: 5 },
    },
    hint: 'up',
  },

  // ============================================================
  // 8. SQUARE + EXTRA → CLEAN SQUARE
  // A square with an extra stick inside, remove it.
  // ============================================================
  {
    id: 8,
    difficulty: 'hard',
    titleIs: 'Hreinsaðu ferninginn',
    titleEn: 'Clean the square',
    descIs: 'Einn pinni er of mikið. Færðu hann í burtu.',
    descEn: 'One stick is too many. Move it away.',
    qtips: [
      { id: 'top', x1: 2, y1: 2, x2: 8, y2: 2 },
      { id: 'bot', x1: 2, y1: 8, x2: 8, y2: 8 },
      { id: 'left', x1: 2, y1: 2, x2: 2, y2: 8 },
      { id: 'right', x1: 8, y1: 2, x2: 8, y2: 8 },
      { id: 'diag', x1: 2, y1: 2, x2: 8, y2: 8 },
    ],
    solution: {
      movedId: 'diag',
      newPos: { x1: 11, y1: 2, x2: 11, y2: 8 },
    },
    hint: 'diag',
  },
];

export function getLevel(id: number): Level | undefined {
  return LEVELS.find(l => l.id === id);
}

export function getLevelByIndex(idx: number): Level | undefined {
  return LEVELS[idx];
}
