import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { t } from '@/i18n/strings';
import { LanguageToggle } from '@/components/LanguageToggle';

export function HomeScreen() {
  const navigate = useNavigate();
  const language = useGameStore((s) => s.language);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-cream-dark flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background decorative Q-tips */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 600"
        preserveAspectRatio="none"
      >
        <g opacity="0.08">
          <DecorQtip x1={20} y1={50} x2={80} y2={30} />
          <DecorQtip x1={320} y1={100} x2={380} y2={140} />
          <DecorQtip x1={40} y1={480} x2={110} y2={520} />
          <DecorQtip x1={280} y1={520} x2={360} y2={490} />
          <DecorQtip x1={340} y1={280} x2={390} y2={340} />
          <DecorQtip x1={10} y1={280} x2={70} y2={240} />
        </g>
      </svg>

      <div className="absolute top-6 right-6 z-10">
        <LanguageToggle />
      </div>

      <motion.div
        className="text-center max-w-md z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <motion.svg
          viewBox="0 0 200 100"
          className="w-48 h-24 mb-6 drop-shadow-lg"
          initial={{ scale: 0.8, rotate: -5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <line
            x1="20"
            y1="50"
            x2="180"
            y2="50"
            stroke="#E8D5B7"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="20" cy="50" r="12" fill="#FFFDF7" stroke="#D4C4A0" strokeWidth="1.5" />
          <circle cx="180" cy="50" r="12" fill="#FFFDF7" stroke="#D4C4A0" strokeWidth="1.5" />
        </motion.svg>

        <h1 className="font-display text-[clamp(2.5rem,10vw,4rem)] text-navy leading-none mb-2">
          {t(language, 'title')}
        </h1>
        <p className="font-serif-italic text-lg text-sand mb-8">
          {t(language, 'subtitle')}
        </p>
        <p className="text-sm text-navy/70 mb-10 leading-relaxed max-w-xs">
          {t(language, 'tagline')}
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/levels')}
          className="inline-flex items-center gap-2 px-10 py-4 bg-navy text-cream text-sm font-semibold tracking-[0.15em] uppercase rounded-full shadow-lg shadow-navy/25 transition-shadow hover:shadow-xl hover:shadow-navy/30"
        >
          {t(language, 'play')}
          <span className="text-base">→</span>
        </motion.button>

        <p className="mt-12 text-xs text-sand italic tracking-wide">
          {t(language, 'madeBy')}
        </p>
      </motion.div>
    </div>
  );
}

function DecorQtip({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1F3A73" strokeWidth="4" strokeLinecap="round" />
      <circle cx={x1} cy={y1} r="6" fill="#1F3A73" />
      <circle cx={x2} cy={y2} r="6" fill="#1F3A73" />
    </g>
  );
}
