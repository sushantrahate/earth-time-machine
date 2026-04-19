import { useEffect, useRef, useState } from 'react';
import { interp, CO2 } from '../data/climate';

export default function ShockSection({ birthYear }) {
  const numRef  = useRef();
  const [settled, setSettled] = useState(false);
  const final = (interp(CO2, 2026) - interp(CO2, birthYear)).toFixed(1);
  const age   = 2026 - birthYear;
  const ppmPerYear = ((interp(CO2, 2026) - interp(CO2, birthYear)) / age).toFixed(2);
  const seaRise = (0.0046 * age).toFixed(1);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    setSettled(false);
    const target = interp(CO2, 2026) - interp(CO2, birthYear);
    const dur = 1800, start = performance.now();
    let raf;
    const tick = (now) => {
      const p    = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = `+${(target * ease).toFixed(1)}`;
      if (p < 1) { raf = requestAnimationFrame(tick); }
      else { el.textContent = `+${target.toFixed(1)}`; setSettled(true); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [birthYear]);

  return (
    <section id="shock">
      <div className="shock-bg-text display">+{final}</div>
      <div className="text-center px-6 relative" style={{zIndex:10}}>
        <div className="shock-year-badge mono rv">Born in {birthYear} · Living in 2026</div>
        <div className="serif rv" style={{fontSize:'1.05rem',color:'var(--text-sec)',fontStyle:'italic',marginBottom:'.5rem',transitionDelay:'.1s'}}>
          In your lifetime, CO₂ has risen by
        </div>

        <div className="co2-breath-wrap rv" style={{transitionDelay:'.2s'}}>
          <div
            ref={numRef}
            className={`shock-number display${settled ? ' breathing' : ''}`}
          >+0</div>
          <div className="breath-ring" />
          <div className="breath-label mono">ppm of CO₂</div>
        </div>

        <div className="shock-unit mono rv" style={{transitionDelay:'.3s'}}>parts per million</div>
        <div className="serif rv" style={{fontSize:'1rem',color:'var(--text-sec)',fontStyle:'italic',marginTop:'1.5rem',maxWidth:'440px',margin:'1.5rem auto 0',lineHeight:1.85,transitionDelay:'.4s'}}>
          That's {final} ppm added to our atmosphere in your {age} years.
          The air you breathe today has more carbon than at any point in the last 3 million years.
        </div>

        {/* Years lived stat grid */}
        <div className="yl-grid rv" style={{transitionDelay:'.5s'}}>
          <div className="yl-item">
            <div className="yl-val display">{age}</div>
            <div className="yl-label mono">years on Earth</div>
          </div>
          <div className="yl-item">
            <div className="yl-val display">{Math.floor(age/10)}</div>
            <div className="yl-label mono">decades witnessed</div>
          </div>
          <div className="yl-item">
            <div className="yl-val display" style={{color:'var(--red)'}}>{ppmPerYear}</div>
            <div className="yl-label mono">ppm CO₂ / year of your life</div>
          </div>
          <div className="yl-item">
            <div className="yl-val display" style={{color:'var(--blue-lt)'}}>{seaRise}mm</div>
            <div className="yl-label mono">sea rise since birth</div>
          </div>
        </div>
      </div>
    </section>
  );
}
