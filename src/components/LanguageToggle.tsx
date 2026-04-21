import { useGameStore } from '@/store/gameStore';

export function LanguageToggle() {
  const { language, setLanguage } = useGameStore();

  return (
    <div className="flex gap-1 bg-white/60 backdrop-blur-md p-1 rounded-full">
      <button
        onClick={() => setLanguage('is')}
        className={`px-3 py-1.5 text-xs font-semibold tracking-[0.15em] rounded-full transition-all ${
          language === 'is'
            ? 'bg-navy text-cream'
            : 'text-navy hover:bg-white/40'
        }`}
      >
        IS
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 text-xs font-semibold tracking-[0.15em] rounded-full transition-all ${
          language === 'en'
            ? 'bg-navy text-cream'
            : 'text-navy hover:bg-white/40'
        }`}
      >
        EN
      </button>
    </div>
  );
}
