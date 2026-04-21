import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { t } from '@/i18n/strings';
import { LEVELS } from '@/data/levels';
import type { Difficulty } from '@/types';

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'bg-sage',
  medium: 'bg-saffron',
  hard: 'bg-terracotta',
};

export function LevelsScreen() {
  const navigate = useNavigate();
  const { language, completions } = useGameStore();

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-border">
        <button
          onClick={() => navigate('/')}
          className="text-sm font-medium text-navy px-3 py-2 rounded hover:bg-cream transition-colors min-w-[80px] text-left"
        >
          ← {t(language, 'back')}
        </button>
        <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-navy">
          {t(language, 'levels')}
        </h2>
        <div className="w-20" />
      </header>

      <motion.div
        className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4 p-6 max-w-4xl mx-auto w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05 }}
      >
        {LEVELS.map((level, idx) => {
          const completion = completions[level.id];
          const isCompleted = Boolean(completion);

          return (
            <motion.button
              key={level.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/play/${idx}`)}
              className={`bg-white border-2 rounded-xl p-5 text-left relative min-h-[130px] flex flex-col justify-between transition-colors ${
                isCompleted ? 'border-sage' : 'border-border hover:border-navy/30'
              }`}
            >
              <div className="font-serif-italic text-3xl font-bold text-navy leading-none not-italic">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div>
                <div className="text-sm font-medium text-navy mb-2 leading-tight">
                  {language === 'is' ? level.titleIs : level.titleEn}
                </div>
                <div
                  className={`inline-block px-2 py-0.5 text-[0.65rem] font-semibold tracking-[0.1em] uppercase text-white rounded ${
                    DIFFICULTY_COLORS[level.difficulty]
                  }`}
                >
                  {t(language, level.difficulty)}
                </div>
              </div>
              {isCompleted && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-sage text-white rounded-full flex items-center justify-center text-xs font-bold">
                  ✓
                </div>
              )}
              {isCompleted && completion && (
                <div className="absolute bottom-3 right-3 text-[0.65rem] text-sand">
                  {completion.moves} {t(language, 'moves').toLowerCase()}
                </div>
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
