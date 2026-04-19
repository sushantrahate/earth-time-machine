import { useEffect, useState } from 'react';
import { interp, CO2 } from '../data/climate';

const YEAR_FACTS = {
  1988:'NASA scientist James Hansen testifies to Congress: global warming is real.',
  1992:'The Earth Summit in Rio produces the first global climate treaty.',
  1997:'The Kyoto Protocol — the first binding emissions treaty — is adopted.',
  1998:'El Niño makes this the hottest year ever recorded at that time.',
  2005:'Hurricane Katrina kills 1,800 people. Arctic ice hits a then-record low.',
  2007:'Arctic sea ice shatters all records. The IPCC wins the Nobel Peace Prize.',
  2012:'Arctic ice crashes to an all-time low of 3.39 million km².',
  2015:'CO₂ crosses 400 ppm. The Paris Agreement is signed by 195 nations.',
  2016:'Hottest year on record at the time. The Great Barrier Reef mass bleaches.',
  2019:'Amazon fires burn 900,000 hectares. Global school climate strikes erupt.',
  2020:'COVID lockdowns briefly cut emissions — but CO₂ still rose.',
  2023:'Hottest year in recorded history. Every month June–Dec breaks records.',
  2024:'First full calendar year above 1.5°C. Record deforestation in Bolivia.',
};

function getYearColor(year) {
  const frac = (year - 1950) / 76;
  const r = Math.floor(78  + frac * 142);
  const g = Math.floor(158 - frac * 42);
  const b = Math.floor(107 - frac * 90);
  return `rgb(${r},${g},${b})`;
}

function getNearestFact(year) {
  const keys = Object.keys(YEAR_FACTS).map(Number);
  const nearest = keys.reduce((best, k) => Math.abs(k - year) < Math.abs(best - year) ? k : best, keys[0]);
  if (Math.abs(nearest - year) <= 2) return `${nearest}: ${YEAR_FACTS[nearest]}`;
  return null;
}

export default function Scrubber({ birthYear, sliderYear, onSlider }) {
  const [year, setYear] = useState(sliderYear);
  const pct = ((year - 1950) / (2026 - 1950) * 100).toFixed(1);
  const co2  = interp(CO2, year).toFixed(1);
  const fact = getNearestFact(year);

  const handleChange = (e) => {
    const y = parseInt(e.target.value);
    setYear(y);
    onSlider(y);
  };

  useEffect(() => { setYear(sliderYear); }, [sliderYear]);

  const ticks = [1950,1960,1970,1980,1990,2000,2010,2020,2026];

  return (
    <section id="scrubber-section" className="rv">
      <div className="mono" style={{fontSize:'.6rem',letterSpacing:'.35em',color:'var(--text-sec)',textTransform:'uppercase',textAlign:'center',marginBottom:'.5rem'}}>
        Drag to explore any year
      </div>
      <div className="scrubber-year-display display" style={{color: getYearColor(year)}}>
        {year}
      </div>

      <div className="slider-wrap" style={{maxWidth:720,margin:'0 auto 1rem'}}>
        <input
          type="range"
          className="earth-slider"
          min="1950" max="2026"
          value={year}
          onChange={handleChange}
          style={{'--pct': pct + '%'}}
        />
      </div>

      <div className="slider-ticks mono" style={{display:'flex',justifyContent:'space-between',maxWidth:720,margin:'0 auto',padding:'0 4px'}}>
        {ticks.map(t => <span key={t} style={{fontSize:'.54rem',color:'var(--fade)'}}>{t}</span>)}
      </div>

      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'1rem',marginTop:'1.8rem',flexWrap:'wrap'}}>
        <span className="co2-pill co2-then mono">CO₂ {year}: {co2} ppm</span>
        <span style={{color:'var(--fade)',fontSize:'1.1rem'}}>→</span>
        <span className="co2-pill co2-now mono">CO₂ 2026: {(CO2[2026]||427).toFixed(1)} ppm</span>
      </div>

      {fact && (
        <div className="year-fact serif">{fact}</div>
      )}
    </section>
  );
}
