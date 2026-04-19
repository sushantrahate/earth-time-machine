import { useState } from 'react';
import { interp, CO2, TEMP, ICE, POP, FOREST, SEA } from '../data/climate';
import { COUNTRY_DATA } from '../data/countries';

function getSnapshot(year, country) {
  const tOff = (COUNTRY_DATA[country] || COUNTRY_DATA.World).tempOffset;
  return {
    co2:    interp(CO2,    year).toFixed(1),
    temp:   (interp(TEMP,  year) + tOff).toFixed(2),
    ice:    interp(ICE,    Math.max(year, 1979)).toFixed(2),
    forest: interp(FOREST, year).toFixed(2),
    pop:    interp(POP,    year).toFixed(2),
    sea:    interp(SEA,    year).toFixed(0),
  };
}

const LABELS = ['CO₂ at birth', 'Temp anomaly', 'Arctic ice', 'Forest cover', 'Population', 'Sea level'];
const UNITS  = ['ppm', '°C', 'M km²', 'B ha', 'B', 'mm'];
const KEYS   = ['co2', 'temp', 'ice', 'forest', 'pop', 'sea'];

export default function CompareSection({ birthYear, country }) {
  const [y2Input, setY2Input]   = useState('');
  const [y2,      setY2]        = useState(null);

  const compare = () => {
    const val = parseInt(y2Input);
    if (val >= 1950 && val <= 2010) setY2(val);
  };

  const snap1 = getSnapshot(birthYear, country);
  const snap2 = y2 ? getSnapshot(y2, country) : null;
  const co2Gap = y2 ? Math.abs(interp(CO2, Math.max(birthYear,y2)) - interp(CO2, Math.min(birthYear,y2))).toFixed(1) : null;

  return (
    <section style={{padding:'3rem 1.5rem',maxWidth:900,margin:'0 auto'}}>
      <div className="section-tag mono rv">◈ &nbsp; Compare Two Generations &nbsp; ◈</div>
      <p className="serif rv" style={{color:'var(--fade)',fontStyle:'italic',textAlign:'center',marginBottom:'2rem',fontSize:'.95rem',transitionDelay:'.05s'}}>
        Enter a second birth year to see the generational climate gap side-by-side.
      </p>

      <div className="rv" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'2rem',flexWrap:'wrap',marginBottom:'2rem',transitionDelay:'.1s'}}>
        <div style={{textAlign:'center'}}>
          <div className="mono" style={{fontSize:'.55rem',color:'var(--fade)',marginBottom:'.4rem'}}>YOUR YEAR</div>
          <div className="display" style={{fontSize:'2rem',fontWeight:900,color:'var(--gold)'}}>{birthYear}</div>
        </div>
        <div className="mono" style={{color:'var(--fade)',fontSize:'1.2rem'}}>↔</div>
        <div style={{textAlign:'center'}}>
          <div className="mono" style={{fontSize:'.55rem',color:'var(--fade)',marginBottom:'.4rem'}}>COMPARE YEAR</div>
          <input
            type="number"
            className="compare-year-input"
            placeholder="2000"
            min="1950" max="2010"
            value={y2Input}
            onChange={e => setY2Input(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && compare()}
          />
        </div>
        <button className="cta-btn" style={{fontSize:'.65rem',padding:'.75rem 1.6rem'}} onClick={compare}>
          Compare →
        </button>
      </div>

      {y2 && snap2 && (
        <>
          <div className="display" style={{fontSize:'1.6rem',fontWeight:700,color:'var(--cream)',textAlign:'center',marginBottom:'.5rem'}}>
            {birthYear} vs {y2}
          </div>
          <div className="serif" style={{color:'var(--amber)',fontStyle:'italic',textAlign:'center',marginBottom:'2.5rem',fontSize:'.95rem',lineHeight:1.7}}>
            {Math.abs(birthYear - y2)} years apart — the planet absorbed +{co2Gap} ppm of CO₂ between these two births.
          </div>

          <div className="compare-cards-grid">
            <div className="cmp-card">
              <div className="cmp-label">Born {birthYear} {birthYear < y2 ? '(Earlier)' : '(Later)'}</div>
              {KEYS.map((k, i) => (
                <div key={k} className="cmp-metric">
                  <span>{LABELS[i]}</span>
                  <span className="cmp-val">{snap1[k]} {UNITS[i]}</span>
                </div>
              ))}
            </div>
            <div className="cmp-card" style={{borderColor:'rgba(90,170,212,.2)'}}>
              <div className="cmp-label" style={{color:'var(--blue-lt)'}}>Born {y2} {y2 < birthYear ? '(Earlier)' : '(Later)'}</div>
              {KEYS.map((k, i) => (
                <div key={k} className="cmp-metric">
                  <span>{LABELS[i]}</span>
                  <span className="cmp-val" style={{color:'var(--blue-lt)'}}>{snap2[k]} {UNITS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cmp-diff">
            CO₂ difference between births: <strong style={{color:'var(--gold)'}}>{co2Gap} ppm</strong>
            {' · '}
            Temp difference: <strong style={{color:'#e07868'}}>+{Math.abs(interp(TEMP,birthYear) - interp(TEMP,y2)).toFixed(2)}°C</strong>
          </div>
        </>
      )}
    </section>
  );
}
