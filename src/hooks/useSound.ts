import { useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';

type SoundType = 'select' | 'move' | 'solve' | 'reset';

export function useSound() {
  const soundEnabled = useGameStore((s) => s.soundEnabled);

  const play = useCallback(
    (type: SoundType) => {
      if (!soundEnabled) return;
      try {
        const AudioCtx =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const now = ctx.currentTime;

        switch (type) {
          case 'select':
            osc.frequency.value = 440;
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
            break;
          case 'move':
            osc.frequency.value = 523.25;
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc.start(now);
            osc.stop(now + 0.15);
            break;
          case 'solve': {
            // Play a 3-note ascending chime
            const freqs = [523.25, 659.25, 783.99];
            freqs.forEach((f, i) => {
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.connect(g);
              g.connect(ctx.destination);
              o.frequency.value = f;
              const start = now + i * 0.12;
              g.gain.setValueAtTime(0.25, start);
              g.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
              o.start(start);
              o.stop(start + 0.3);
            });
            osc.stop(now);
            break;
          }
          case 'reset':
            osc.frequency.value = 220;
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
            break;
        }
      } catch (e) {
        // Silent fail if audio isn't available
        console.debug('Audio playback failed:', e);
      }
    },
    [soundEnabled]
  );

  return { play };
}
