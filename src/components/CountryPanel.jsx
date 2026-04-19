import { COUNTRY_DATA } from '../data/countries';
import { interp, TEMP } from '../data/climate';

function RiskColor(risk) {
  return risk === 'Extreme' ? '#8e0000'
    : risk === 'Very High'  ? '#e74c3c'
    : risk === 'High'       ? '#e67e22'
    : '#f0c84a';
}

export default function CountryPanel({ country, birthYear }) {
  const cData = COUNTRY_DATA[country];
  if (!cData || country === 'World') return null;

  const tempWorld  = TEMP[2026] || 1.25;
  const tempLocal  = tempWorld + cData.tempOffset;
  const tempBirth  = interp(TEMP, birthYear) + cData.tempOffset;
  const localRise  = (tempLocal - tempBirth).toFixed(2);
  const worldRise  = (tempWorld - interp(TEMP, birthYear)).toFixed(2);

  return (
    <div id="country-panel">
      <div style={{maxWidth:960,margin:'0 auto'}}>
        <div className="section-tag mono" style={{marginBottom:'1.5rem'}}>
          ◈ &nbsp; {cData.flag} {country} vs World &nbsp; ◈
        </div>

        <div className="country-stats-grid">
          {/* Warming comparison */}
          <div className="country-stat-card">
            <div className="csc-label">Local Warming Since {birthYear}</div>
            <div style={{display:'flex',alignItems:'center',gap:'.75rem',marginTop:'.5rem'}}>
              <div style={{flex:1}}>
                <div className="csc-bar-row">
                  <span className="csc-bar-label">{country}</span>
                  <div className="csc-bar-track">
                    <div className="csc-bar-fill" style={{background:'#e74c3c',width:`${Math.min(parseFloat(localRise)/4*100,100)}%`}} />
                  </div>
                </div>
                <div className="csc-bar-row">
                  <span className="csc-bar-label">World</span>
                  <div className="csc-bar-track">
                    <div className="csc-bar-fill" style={{background:'rgba(219,168,74,.6)',width:`${Math.min(parseFloat(worldRise)/4*100,100)}%`}} />
                  </div>
                </div>
              </div>
              <div>
                <div className="csc-val" style={{color:'#e74c3c'}}>+{localRise}°C</div>
                <div className="csc-diff">World: +{worldRise}°C</div>
              </div>
            </div>
          </div>

          {/* CO₂ per capita */}
          <div className="country-stat-card">
            <div className="csc-label">CO₂ Per Capita (t/person)</div>
            <div style={{display:'flex',alignItems:'center',gap:'.75rem',marginTop:'.5rem'}}>
              <div style={{flex:1}}>
                <div className="csc-bar-row">
                  <span className="csc-bar-label">{birthYear}</span>
                  <div className="csc-bar-track">
                    <div className="csc-bar-fill" style={{background:'rgba(82,169,110,.7)',width:`${Math.min(cData.co2PerCap1985/20*100,100)}%`}} />
                  </div>
                </div>
                <div className="csc-bar-row">
                  <span className="csc-bar-label">2026</span>
                  <div className="csc-bar-track">
                    <div className="csc-bar-fill" style={{background:'#e74c3c',width:`${Math.min(cData.co2PerCap2026/20*100,100)}%`}} />
                  </div>
                </div>
              </div>
              <div>
                <div className="csc-val" style={{color:'#e74c3c'}}>{cData.co2PerCap2026}t</div>
                <div className="csc-diff">Was: {cData.co2PerCap1985}t</div>
              </div>
            </div>
          </div>

          {/* Risk level */}
          <div className="country-stat-card">
            <div className="csc-label">Climate Risk Level</div>
            <div style={{marginTop:'.5rem'}}>
              <div className="csc-val" style={{color:RiskColor(cData.risk)}}>{cData.risk}</div>
              <div style={{fontSize:'.62rem',color:'var(--fade)',marginTop:'.3rem',lineHeight:1.5}}>{cData.riskNote}</div>
            </div>
          </div>

          {/* Local anomaly */}
          <div className="country-stat-card">
            <div className="csc-label">Local Temp Anomaly 2026</div>
            <div style={{marginTop:'.5rem'}}>
              <div className="csc-val" style={{color:'#e74c3c'}}>+{tempLocal.toFixed(2)}°C</div>
              <div style={{fontSize:'.62rem',color:'var(--fade)',marginTop:'.3rem'}}>
                {cData.tempOffset > 0 ? `+${cData.tempOffset.toFixed(1)}°C above` : 'At'} global average
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
