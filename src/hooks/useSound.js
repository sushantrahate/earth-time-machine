import { useRef, useState, useCallback } from 'react';
import { interp } from '../data/climate';
import { CO2 } from '../data/climate';

export function useSound() {
  const [soundOn, setSoundOn] = useState(false);
  const ctxRef   = useRef(null);
  const gainRef  = useRef(null);
  const nodeRef  = useRef(null);

  const initAudio = useCallback(() => {
    if (ctxRef.current) return true;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.value = 400;
      osc1.type = 'sine'; osc1.frequency.value = 55;
      osc2.type = 'sine'; osc2.frequency.value = 57.5;
      gain.gain.value = 0;
      master.gain.value = 0.45;

      osc1.connect(gain); osc2.connect(gain);
      gain.connect(filter); filter.connect(master);
      master.connect(ctx.destination);
      osc1.start(); osc2.start();

      ctxRef.current  = ctx;
      gainRef.current = gain;
      nodeRef.current = { osc1, osc2, filter };
      return true;
    } catch (e) {
      console.warn('Web Audio not supported', e);
      return false;
    }
  }, []);

  const updatePitch = useCallback((co2Val) => {
    if (!nodeRef.current || !ctxRef.current) return;
    const t = Math.max(0, Math.min((co2Val - 310) / 120, 1));
    const freq = 45 + t * 30;
    const now = ctxRef.current.currentTime;
    nodeRef.current.osc1.frequency.setTargetAtTime(freq, now, 1.5);
    nodeRef.current.osc2.frequency.setTargetAtTime(freq * 1.045, now, 1.5);
    nodeRef.current.filter.frequency.setTargetAtTime(300 + t * 400, now, 1.5);
  }, []);

  const toggle = useCallback(() => {
    const ok = initAudio();
    if (!ok) return;
    const ctx  = ctxRef.current;
    const gain = gainRef.current;
    const now  = ctx.currentTime;

    setSoundOn(prev => {
      const next = !prev;
      if (next) {
        ctx.resume().then(() => {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.6, now, 0.4);
          updatePitch(CO2[2026] || 427);
        });
      } else {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0, now, 0.4);
      }
      return next;
    });
  }, [initAudio, updatePitch]);

  return { soundOn, toggle, updatePitch };
}
