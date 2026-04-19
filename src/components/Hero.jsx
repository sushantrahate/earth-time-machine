// src/components/Hero.jsx
import { useRef } from 'react';
import { useGlobe } from '../hooks/useGlobe';

export default function Hero({ birthYear, onReveal }) {
  const inputRef  = useRef();
  const canvasRef = useRef();
  useGlobe(canvasRef, birthYear);

  const start = () => {
    const y = parseInt(inputRef.current?.value) || 1985;
    onReveal(y);
  };

  return (
    <section id="hero">
      {/* Globe canvas — absolutely fills the hero, drawn right-of-centre */}
      <canvas
        ref={canvasRef}
        id="globe-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.85,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <div className="hero-content">
        <div className="eyebrow mono">🌍 &nbsp; Earth Day 2026 &nbsp;·&nbsp; Climate Time Machine</div>
        <h1 className="display hero-title">
          What did Earth look like<br />
          <em>when you were born?</em>
        </h1>
        <p className="hero-sub serif">
          Climate numbers are abstract. Your birth year makes them personal.<br />
          Enter your year — and feel what changed.
        </p>
        <div className="input-ring-wrap">
          <div className="input-label mono">Your birth year</div>
          <div className="ring-container">
            <svg className="ring-svg" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="95" stroke="rgba(78,158,107,.25)" strokeWidth="1" strokeDasharray="8 6" />
              <circle cx="100" cy="100" r="85" stroke="rgba(78,158,107,.1)"  strokeWidth="1" />
              <circle cx="100" cy="100" r="75" stroke="rgba(78,158,107,.06)" strokeWidth="1" strokeDasharray="3 12" />
            </svg>
            <input
              ref={inputRef}
              type="number"
              className="year-input"
              placeholder="1985"
              min="1950" max="2010"
              onKeyDown={e => e.key === 'Enter' && start()}
            />
          </div>
          <div className="mono" style={{fontSize:'.58rem',color:'rgba(122,106,90,.5)'}}>1950 — 2010</div>
          <button className="cta-btn" onClick={start}>Open the Time Capsule ↗</button>
          <div className="mono" style={{fontSize:'.52rem',color:'var(--fade)',opacity:.6,letterSpacing:'.2em'}}>↩ press enter to begin</div>
        </div>
      </div>
      <div className="scroll-cue mono">
        <div className="scroll-arrow" />
        <span>enter year above</span>
      </div>
    </section>
  );
}