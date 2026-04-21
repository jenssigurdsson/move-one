import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { t } from '@/i18n/strings';
import { LEVELS, getLevelByIndex } from '@/data/levels';
import { Qtip } from '@/components/Qtip';
import { DecorationSymbol } from '@/components/DecorationSymbol';
import { DestinationGhost } from '@/components/DestinationGhost';
import { isLevelSolved, computeBoardBounds } from '@/lib/puzzleLogic';
import { useSound } from '@/hooks/useSound';
import type { Qtip as QtipType } from '@/types';

export function PlayScreen() {
  const navigate = useNavigate();
  const { idx } = useParams<{ idx: string }>();
  const levelIdx = parseInt(idx || '0', 10);
  const level = getLevelByIndex(levelIdx);

  const { language, recordCompletion } = useGameStore();
  const { play } = useSound();

  const [qtips, setQtips] = useState<QtipType[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const loadLevel = useCallback(() => {
    if (!level) return;
    setQtips(level.qtips.map((q) => ({ ...q })));
    setSelectedId(null);
    setMoves(0);
    setSolved(false);
    setShowHint(false);
  }, [level]);

  useEffect(() => {
    loadLevel();
  }, [loadLevel]);

  // Check solution after each move
  useEffect(() => {
    if (!level || qtips.length === 0 || solved) return;
    if (isLevelSolved(qtips, level)) {
      setSolved(true);
      play('solve');
      recordCompletion(level.id, moves);
    }
  }, [qtips, level, solved, moves, recordCompletion, play]);

  const handleSelect = (id: string) => {
    if (solved) return;
    play('select');
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleDestination = () => {
    if (!selectedId || !level || solved) return;
    play('move');
    setQtips((prev) =>
      prev.map((q) =>
        q.id === selectedId
          ? {
              ...q,
              x1: level.solution.newPos.x1,
              y1: level.solution.newPos.y1,
              x2: level.solution.newPos.x2,
              y2: level.solution.newPos.y2,
            }
          : q
      )
    );
    setSelectedId(null);
    setMoves((m) => m + 1);
  };

  const handleReset = () => {
    play('reset');
    loadLevel();
  };

  const handleNext = () => {
    if (levelIdx < LEVELS.length - 1) {
      navigate(`/play/${levelIdx + 1}`);
    } else {
      navigate('/levels');
    }
  };

  // Compute scaling + offsets
  const boardGeom = useMemo(() => {
    if (!level || qtips.length === 0) return null;
    const bounds = computeBoardBounds(qtips, level);
    const boardW = 500;
    const boardH = 400;
    const scaleX = boardW / (bounds.maxX - bounds.minX);
    const scaleY = boardH / (bounds.maxY - bounds.minY);
    const scale = Math.min(scaleX, scaleY);
    const offsetX =
      -bounds.minX * scale + (boardW - (bounds.maxX - bounds.minX) * scale) / 2;
    const offsetY =
      -bounds.minY * scale + (boardH - (bounds.maxY - bounds.minY) * scale) / 2;
    return { boardW, boardH, scale, offsetX, offsetY };
  }, [qtips, level]);

  if (!level || !boardGeom) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-navy">Level not found</p>
      </div>
    );
  }

  const { boardW, boardH, scale, offsetX, offsetY } = boardGeom;
  const sol = level.solution.newPos;
  const showDestination = Boolean(selectedId) && !solved;

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-border">
        <button
          onClick={() => navigate('/levels')}
          className="text-sm font-medium text-navy px-3 py-2 rounded hover:bg-cream transition-colors min-w-[80px] text-left"
        >
          ← {t(language, 'back')}
        </button>
        <div className="text-center flex-1">
          <div className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-sand">
            {t(language, 'level')} {levelIdx + 1} / {LEVELS.length}
          </div>
          <div className="font-serif-italic text-[1.05rem] font-semibold text-navy mt-0.5 not-italic">
            {language === 'is' ? level.titleIs : level.titleEn}
          </div>
        </div>
        <div className="bg-cream px-3 py-1.5 rounded-lg text-center min-w-[80px]">
          <div className="text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-sand">
            {t(language, 'moves')}
          </div>
          <div className="font-serif-italic text-xl font-bold text-navy leading-none not-italic">
            {moves}
          </div>
        </div>
      </header>

      <div className="px-6 py-4 text-center bg-white border-b border-border">
        <p className="text-[0.95rem] text-navy/70 max-w-lg mx-auto leading-relaxed">
          {language === 'is' ? level.descIs : level.descEn}
        </p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-6 gap-4">
        <div className="w-full max-w-[560px] aspect-[5/4] bg-white rounded-2xl shadow-md shadow-navy/[0.08] border border-border relative overflow-hidden">
          <svg
            viewBox={`0 0 ${boardW} ${boardH}`}
            className="w-full h-full block bg-dotted"
          >
            {/* Decorations (+, =) */}
            {level.decorations?.map((dec, i) => (
              <DecorationSymbol
                key={i}
                decoration={dec}
                scale={scale}
                offsetX={offsetX}
                offsetY={offsetY}
              />
            ))}

            {/* Destination ghost */}
            {showDestination && (
              <DestinationGhost
                x1={sol.x1 * scale + offsetX}
                y1={sol.y1 * scale + offsetY}
                x2={sol.x2 * scale + offsetX}
                y2={sol.y2 * scale + offsetY}
                onClick={handleDestination}
              />
            )}

            {/* Hint ring */}
            {showHint && !solved &&
              qtips
                .filter((q) => q.id === level.hint)
                .map((q) => {
                  const cx = ((q.x1 + q.x2) / 2) * scale + offsetX;
                  const cy = ((q.y1 + q.y2) / 2) * scale + offsetY;
                  return (
                    <circle
                      key={`hint-${q.id}`}
                      cx={cx}
                      cy={cy}
                      r={28}
                      fill="none"
                      stroke="#E76F51"
                      strokeWidth={2}
                      strokeDasharray="4 3"
                      className="animate-hint-ring origin-center"
                    />
                  );
                })}

            {/* Q-tips */}
            {qtips.map((q) => (
              <Qtip
                key={q.id}
                qtip={q}
                scale={scale}
                offsetX={offsetX}
                offsetY={offsetY}
                selected={selectedId === q.id}
                onSelect={handleSelect}
                locked={solved}
                solved={solved}
              />
            ))}
          </svg>

          {/* Solved overlay */}
          <AnimatePresence>
            {solved && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-cream/92 backdrop-blur-sm flex items-center justify-center z-10"
              >
                <motion.div
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="text-center p-8"
                >
                  <div className="text-5xl text-sage mb-2">✦</div>
                  <div className="font-serif-italic text-3xl font-bold text-navy mb-6 not-italic tracking-wide">
                    {t(language, 'solved')}
                  </div>
                  <div className="text-sm text-sand mb-6">
                    {moves} {t(language, 'moves').toLowerCase()}
                  </div>
                  <button
                    onClick={handleNext}
                    className="px-8 py-3 bg-navy text-cream text-xs font-semibold tracking-[0.15em] uppercase rounded-full shadow-lg shadow-navy/25 hover:shadow-xl transition-shadow"
                  >
                    {t(language, 'next')} →
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!solved && (
          <p className="text-[0.85rem] text-sand italic">
            {selectedId ? t(language, 'tapDestination') : t(language, 'tapToSelect')}
          </p>
        )}
      </div>

      <div className="flex gap-3 justify-center px-6 pb-6 pt-2">
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-white border-[1.5px] border-border text-navy text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-cream transition-colors"
        >
          ↺ {t(language, 'reset')}
        </button>
        <button
          onClick={() => setShowHint(true)}
          disabled={showHint || solved}
          className="px-6 py-3 bg-white border-[1.5px] border-border text-navy text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-cream transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ✦ {t(language, 'hint')}
        </button>
      </div>
    </div>
  );
}
