import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomeScreen } from '@/screens/HomeScreen';
import { LevelsScreen } from '@/screens/LevelsScreen';
import { PlayScreen } from '@/screens/PlayScreen';
import { useGameStore } from '@/store/gameStore';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function App() {
  const { setUserId, syncFromSupabase } = useGameStore();

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id);
        syncFromSupabase();
      }
    });

    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id);
        syncFromSupabase();
      } else {
        setUserId(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [setUserId, syncFromSupabase]);

  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/levels" element={<LevelsScreen />} />
      <Route path="/play/:idx" element={<PlayScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
