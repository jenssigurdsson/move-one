import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language, LevelCompletion } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface GameState {
  language: Language;
  soundEnabled: boolean;
  completions: Record<number, LevelCompletion>;
  userId: string | null;

  setLanguage: (lang: Language) => void;
  toggleSound: () => void;
  recordCompletion: (levelId: number, moves: number) => Promise<void>;
  resetProgress: () => void;
  syncFromSupabase: () => Promise<void>;
  setUserId: (id: string | null) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      language: 'is',
      soundEnabled: true,
      completions: {},
      userId: null,

      setLanguage: (lang) => set({ language: lang }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      recordCompletion: async (levelId, moves) => {
        const existing = get().completions[levelId];
        // Only update if first completion or better score
        if (existing && existing.moves <= moves) return;

        const completion: LevelCompletion = {
          levelId,
          moves,
          completedAt: new Date().toISOString(),
        };
        set((s) => ({
          completions: { ...s.completions, [levelId]: completion },
        }));

        // Sync to Supabase if signed in
        const { userId } = get();
        if (isSupabaseConfigured && userId) {
          try {
            await supabase.from('level_completions').upsert({
              user_id: userId,
              level_id: levelId,
              moves,
              completed_at: completion.completedAt,
            });
          } catch (e) {
            console.warn('Failed to sync completion:', e);
          }
        }
      },

      resetProgress: () => set({ completions: {} }),

      syncFromSupabase: async () => {
        if (!isSupabaseConfigured) return;
        const { userId } = get();
        if (!userId) return;

        try {
          const { data } = await supabase
            .from('level_completions')
            .select('*')
            .eq('user_id', userId);
          if (data) {
            const completions: Record<number, LevelCompletion> = {};
            for (const row of data) {
              completions[row.level_id] = {
                levelId: row.level_id,
                moves: row.moves,
                completedAt: row.completed_at,
              };
            }
            set({ completions });
          }
        } catch (e) {
          console.warn('Failed to sync from Supabase:', e);
        }
      },

      setUserId: (id) => set({ userId: id }),
    }),
    {
      name: 'move-one-storage',
      partialize: (state) => ({
        language: state.language,
        soundEnabled: state.soundEnabled,
        completions: state.completions,
      }),
    }
  )
);
