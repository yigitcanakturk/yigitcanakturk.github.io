import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const BPM = 138;
const BEAT_MS = 60000 / BPM;
const D1_FREQ = 36.71;

export default function OverclockTelemetryBar() {
  const canvasRef = useRef(null);
  const [pulseEnabled, setPulseEnabled] = useState(false);

  // Live 138 BPM oscilloscope waveform rendered on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startTime = performance.now();

    const draw = (now) => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle center reference line
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // 138 BPM beat phase (0..1)
      const elapsed = now - startTime;
      const beatPhase = (elapsed % BEAT_MS) / BEAT_MS;
      // Sharp attack, fast decay envelope synced to 138 BPM
      const beatEnv = Math.exp(-beatPhase * 5.2);

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      const midY = height / 2;
      const maxAmp = (height / 2) - 3;

      for (let x = 0; x <= width; x += 2) {
        const normX = x / width;
        // D Phrygian harmonic blend modulated by 138 BPM beat envelope
        const carrier = Math.sin(normX * Math.PI * 8 + elapsed * 0.018);
        const harmonic = 0.4 * Math.sin(normX * Math.PI * 16 - elapsed * 0.029);
        const windowEnv = Math.sin(normX * Math.PI);
        const y = midY + (carrier + harmonic) * maxAmp * (0.28 + 0.72 * beatEnv) * windowEnv;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Web Audio API D1 (36.7 Hz) sub pulse generator at 138 BPM
  useEffect(() => {
    if (!pulseEnabled) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const audioCtx = new AudioCtx();

    const triggerSubPulse = () => {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(D1_FREQ * 1.4, now);
      osc.frequency.exponentialRampToValueAtTime(D1_FREQ, now + 0.035);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.17);
    };

    triggerSubPulse();
    const timer = window.setInterval(triggerSubPulse, BEAT_MS);

    return () => {
      window.clearInterval(timer);
      audioCtx.close().catch(() => {});
    };
  }, [pulseEnabled]);

  return (
    <div className="border-b border-[#F59E0B]/35 bg-[#F59E0B]/10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-2 sm:px-8">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#F59E0B]">
          <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" aria-hidden="true" />
          <span>
            MODE: OVERCLOCK // SAAT: 03:40 AM • UYKU: 0 SAAT • TEMPO: 138 BPM (D PHRYGIAN)
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <canvas
            ref={canvasRef}
            className="h-6 w-28 rounded border border-[#F59E0B]/30 bg-[var(--bg-main)]"
            aria-label="138 BPM Osiloskop Dalga Formu"
          />
          <button
            type="button"
            onClick={() => setPulseEnabled((prev) => !prev)}
            className={`tactile-btn inline-flex cursor-pointer items-center gap-1.5 rounded border px-2 py-1 font-mono text-[11px] font-medium ${
              pulseEnabled
                ? 'border-[#F59E0B] bg-[#F59E0B]/20 text-[#F59E0B]'
                : 'border-[#F59E0B]/35 bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[#F59E0B] hover:text-[#F59E0B]'
            }`}
            title="Web Audio API D1 36.7 Hz Sub Pulse"
          >
            {pulseEnabled ? (
              <Volume2 className="h-3 w-3" />
            ) : (
              <VolumeX className="h-3 w-3" />
            )}
            <span>Sub Pulse</span>
          </button>
        </div>
      </div>
    </div>
  );
}
