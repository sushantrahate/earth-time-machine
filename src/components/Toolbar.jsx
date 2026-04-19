import { useEffect, useState } from 'react';
import { interp, CO2 } from '../data/climate';

function CO2Clock() {
  const [ppm, setPpm] = useState((CO2[2026] || 427).toFixed(4));
  useEffect(() => {
    const base    = CO2[2026] || 427;
    const rate    = 2.4 / (365.25 * 24 * 3600 * 1000);
    const startMs = Date.now();
    let raf;
    const tick = () => {
      setPpm((base + (Date.now() - startMs) * rate).toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="co2-clock mono" title="Live CO₂ estimate (rises ~2.4 ppm/year)">
      🌐 {ppm} ppm
    </div>
  );
}

export default function Toolbar({
  country, onCountryChange,
  futureMode, onToggleFuture,
  parisMode,  onToggleParis,
  soundOn,    onToggleSound,
}) {
  const countries = [
    ['World','🌍 World'],['India','🇮🇳 India'],['China','🇨🇳 China'],
    ['USA','🇺🇸 USA'],['Brazil','🇧🇷 Brazil'],['Russia','🇷🇺 Russia'],
    ['Australia','🇦🇺 Australia'],['UK','🇬🇧 UK'],['Germany','🇩🇪 Germany'],
    ['France','🇫🇷 France'],['Japan','🇯🇵 Japan'],['Canada','🇨🇦 Canada'],
    ['South Africa','🇿🇦 South Africa'],['Nigeria','🇳🇬 Nigeria'],
    ['Indonesia','🇮🇩 Indonesia'],['Pakistan','🇵🇰 Pakistan'],
    ['Bangladesh','🇧🇩 Bangladesh'],['Egypt','🇪🇬 Egypt'],
    ['Mexico','🇲🇽 Mexico'],['Argentina','🇦🇷 Argentina'],
  ];

  return (
    <div id="toolbar">
      <select
        className="tb-select"
        value={country}
        onChange={e => onCountryChange(e.target.value)}
      >
        {countries.map(([val, label]) => (
          <option key={val} value={val}>{label}</option>
        ))}
      </select>

      <button
        className={`tb-btn${futureMode ? ' active' : ''}`}
        onClick={onToggleFuture}
      >
        🔮 {futureMode ? 'Hide Future' : 'Project to 2100'}
      </button>

      <button
        className={`tb-btn${parisMode ? ' active' : ''}`}
        onClick={onToggleParis}
      >
        🌿 Paris Path
      </button>

      <button
        className={`tb-btn${soundOn ? ' active' : ''}`}
        onClick={onToggleSound}
      >
        {soundOn ? '🔊 Sound On' : '🔇 Sound'}
      </button>

      <CO2Clock />
    </div>
  );
}
