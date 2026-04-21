export type Language = 'is' | 'en';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Point {
  x: number;
  y: number;
}

export interface Qtip {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Solution {
  movedId: string;
  newPos: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  };
}

export type DecorationType = 'plus' | 'equals' | 'plus_equals';

export interface Decoration {
  type: DecorationType;
  x: number;
  y: number;
}

export interface Level {
  id: number;
  difficulty: Difficulty;
  titleIs: string;
  titleEn: string;
  descIs: string;
  descEn: string;
  qtips: Qtip[];
  solution: Solution;
  hint: string;
  decorations?: Decoration[];
}

export interface LevelCompletion {
  levelId: number;
  moves: number;
  completedAt: string;
}
