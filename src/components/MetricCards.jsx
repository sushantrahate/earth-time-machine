import { useEffect, useRef } from 'react';
import { interp, CO2, TEMP, ICE, POP, FOREST, SEA, SPARKDATA, PROJECTIONS } from '../data/climate';
import { COUNTRY_DATA } from '../data/countries';

function drawSparkline(canvas, dataObj, birthYear, color, fillColor, parisMode) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W   = canvas.width  = canvas.offsetWidth  * dpr;
  const H   = canvas.height = canvas.offsetHeight * dpr;
  ctx.scale(dpr, dpr);
  const w = W/dpr, h = H/dpr;

  const years = Object.keys(dataObj).map(Number).sort((a,b)=>a-b);
  const vals  = years.map(y => dataObj[y]);
  const mn = Math.min(...vals), mx = Math.max(...vals), range = mx - mn || 1;
  const toX = y => ((y - years[0]) / (2026 - years[0])) * w;
  const toY = v => h - 4 - ((v - mn) / range) * (h - 8);

  // Fill
  ctx.beginPath();
  ctx.moveTo(toX(years[0]), h);
  years.forEach(y => ctx.lineTo(toX(y), toY(dataObj[y])));
  ctx.lineTo(toX(years[years.length-1]), h);
  ctx.closePath();
  ctx.fillStyle = fillColor; ctx.fill();

  // Line
  ctx.beginPath();
  years.forEach((y,i) => i===0 ? ctx.moveTo(toX(y),toY(dataObj[y])) : ctx.lineTo(toX(y),toY(dataObj[y])));
  ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();

  // Paris overlay on CO2 card
  if (parisMode && dataObj === CO2) {
    ctx.beginPath();
    Object.entries(PROJECTIONS.paris.data).sort((a,b)=>a[0]-b[0]).forEach(([y,v],i) => {
      if (parseFloat(y) >= 2026) i===0 ? ctx.moveTo(toX(parseFloat(y)),toY(v)) : ctx.lineTo(toX(parseFloat(y)),toY(v));
    });
    ctx.strokeStyle='rgba(82,169,110,.6)'; ctx.lineWidth=1; ctx.setLineDash([3,4]); ctx.stroke(); ctx.setLineDash([]);
  }

  // Birth marker
  const bx = toX(birthYear), by = toY(interp(dataObj,birthYear));
  ctx.beginPath(); ctx.moveTo(bx,0); ctx.lineTo(bx,h);
  ctx.strokeStyle='rgba(109,191,136,.35)'; ctx.lineWidth=1; ctx.setLineDash([3,4]); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(bx,by,3,0,Math.PI*2);
  ctx.fillStyle=color; ctx.fill();

  // Now dot
  ctx.beginPath(); ctx.arc(toX(2026),toY(interp(dataObj,2026)),3,0,Math.PI*2);
  ctx.fillStyle='#e74c3c'; ctx.fill();
}

function MetricCard({ m, birthYear, parisMode, futureMode, delay }) {
  const canvasRef = useRef();

  useEffect(() => {
    if (canvasRef.current && SPARKDATA[m.dataKey]) {
      drawSparkline(canvasRef.current, SPARKDATA[m.dataKey], birthYear, m.color, m.fill, parisMode);
    }
  }, [birthYear, m, parisMode]);

  const futureVals = { co2:'~800 ppm', temp:'+4.2°C', ice:'~2.1M km²', forest:'~3.8B ha', pop:'~10.4B', sea:'~600mm' };

  return (
    <div
      className="mcard rv"
      style={{'--card-accent': m.accent, transitionDelay: `${delay}s`}}
    >
      {futureMode && futureVals[m.dataKey] && (
        <div style={{position:'absolute',top:'.75rem',right:'.75rem',background:'rgba(138,106,184,.2)',border:'1px solid rgba(138,106,184,.4)',color:'#c0b0e8',fontFamily:'DM Mono,monospace',fontSize:'.57rem',padding:'.22rem .55rem',borderRadius:'100px',letterSpacing:'.1em'}}>
          2100: {futureVals[m.dataKey]}
        </div>
      )}

      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:'.5rem'}}>
        <div>
          <div style={{fontSize:'1.8rem',marginBottom:'.75rem',lineHeight:1}}>{m.icon}</div>
          <span className="mcard-tag" style={{color: m.accent}}>{m.tag}</span>
          <div className="mcard-title">{m.title}</div>
        </div>
        <span className={`cbadge ${m.badgeClass}`}>{m.badge}</span>
      </div>

      <div className="val-split" style={{gridTemplateColumns: m.parisVal != null ? '1fr 1fr 1fr' : '1fr 1fr'}}>
        <div className="val-col">
          <div className="val-year-label">In {birthYear}</div>
          <div className="val-number" style={{color:'var(--cream)'}} data-count data-to={m.thenVal} data-dec={m.dec}>—</div>
          <div className="val-unit mono">{m.unit}</div>
        </div>
        <div className="val-col">
          <div className="val-year-label" style={{color:'rgba(192,57,43,.7)'}}>In 2026</div>
          <div className="val-number" style={{color:m.accent}} data-count data-to={m.nowVal} data-dec={m.dec}>—</div>
          <div className="val-unit mono">{m.unit}</div>
        </div>
        {m.parisVal != null && (
          <div className="val-col" style={{display: parisMode ? 'block' : 'none', borderLeft:'1px solid rgba(78,158,107,.2)', background:'rgba(78,158,107,.05)'}}>
            <div className="val-year-label" style={{color:'rgba(82,169,110,.7)'}}>🌿 Paris</div>
            <div className="val-number" style={{color:'#52a96e'}}>{m.parisVal.toFixed(m.dec)}</div>
            <div className="val-unit mono">{m.unit}</div>
          </div>
        )}
      </div>

      <div className="sparkline-wrap">
        <canvas ref={canvasRef} style={{width:'100%',height:48}} />
      </div>

      <div className="thermo-wrap">
        {m.thermos.map((t, i) => (
          <div key={i} style={{textAlign:'center'}}>
            <div className="thermo" style={{width:14,height:60}}>
              <div className="thermo-fill" style={{background:t.color,height:0}} data-h={(t.val*100).toFixed(1)} />
            </div>
            <div className="thermo-label mono" style={{fontSize:'.5rem',marginTop:'.3rem'}}>{t.label}</div>
          </div>
        ))}
        <div style={{flex:1}}>
          <div className="compare-bars">
            <div className="cbar-row">
              <span className="cbar-label mono">{birthYear}</span>
              <div className="cbar-track"><div className="cbar-fill" style={{background:'rgba(255,255,255,.2)',width:0}} data-w={m.barThen.toFixed(1)} /></div>
            </div>
            <div className="cbar-row">
              <span className="cbar-label mono">2026</span>
              <div className="cbar-track"><div className="cbar-fill" style={{background:m.barColor,width:0}} data-w={m.barNow.toFixed(1)} /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="sting serif">{m.sting}</div>
    </div>
  );
}

function getMetrics(birthYear, country) {
  const cntry = COUNTRY_DATA[country] || COUNTRY_DATA.World;
  const tOff  = cntry.tempOffset;

  const co2T = interp(CO2, birthYear),    co2N = CO2[2026] || 427;
  const tpT  = interp(TEMP, birthYear)+tOff, tpN = (TEMP[2026]||1.25)+tOff;
  const icT  = interp(ICE, Math.max(birthYear,1979)), icN = ICE[2026]||4.5;
  const ppT  = interp(POP, birthYear),    ppN  = POP[2026]||8.29;
  const frT  = interp(FOREST, birthYear), frN  = FOREST[2026]||4.14;
  const slT  = interp(SEA, birthYear),    slN  = SEA[2026]||205;
  const iceP = (icT - icN) / icT * 100;
  const frLost = (frT - frN) * 1000;

  return [
    { icon:'💨', tag:'Atmosphere', title:'Carbon Dioxide', accent:'#e74c3c', thenVal:co2T, nowVal:co2N, unit:'ppm', dec:1, parisVal:420, dataKey:'co2', color:'#e74c3c', fill:'rgba(231,76,60,.08)', barThen:(co2T-310)/120*100, barNow:(co2N-310)/120*100, barColor:'#e74c3c', badge:`+${(co2N-co2T).toFixed(1)} ppm`, badgeClass:'up', sting:`${(co2N-co2T).toFixed(1)} ppm of CO₂ added in your lifetime — the atmosphere you breathe today has never existed in human history.`, thermos:[{label:'Birth',val:(co2T-310)/120,color:'rgba(82,169,110,.7)'},{label:'Now',val:(co2N-310)/120,color:'#e74c3c'}] },
    { icon:'🌡️', tag:'Temperature', title:`${country} Temp Anomaly`, accent:'#e67e22', thenVal:tpT, nowVal:tpN, unit:'°C above 1951–80', dec:2, parisVal:(TEMP[2026]||1.25)-0.2, dataKey:'temp', color:'#e67e22', fill:'rgba(230,126,34,.08)', barThen:(tpT+0.3)/1.7*100, barNow:(tpN+0.3)/1.7*100, barColor:'#e67e22', badge:`+${(tpN-tpT).toFixed(2)}°C`, badgeClass:'up', sting:`${country==='World'?'Earth is':country+' is'} ${(tpN-tpT).toFixed(2)}°C warmer than when you were born.`, thermos:[{label:'Birth',val:(tpT+0.3)/1.7,color:'rgba(82,169,110,.7)'},{label:'Now',val:(tpN+0.3)/1.7,color:'#e67e22'}] },
    { icon:'🧊', tag:'Cryosphere', title:'Arctic Sea Ice', accent:'#89c4d8', thenVal:Math.max(icT,0), nowVal:icN, unit:'million km²', dec:2, dataKey:'ice', color:'#89c4d8', fill:'rgba(137,196,216,.06)', barThen:Math.max(icT,0)/8*100, barNow:icN/8*100, barColor:'#89c4d8', badge:`−${iceP.toFixed(0)}%`, badgeClass:'ice-c', sting:`The Arctic has lost ${iceP.toFixed(0)}% of its summer ice since you were born.`, thermos:[{label:'Birth',val:Math.max(icT,0)/8,color:'#89c4d8'},{label:'Now',val:icN/8,color:'rgba(137,196,216,.35)'}] },
    { icon:'🌲', tag:'Biosphere', title:'Global Forest Cover', accent:'#52a96e', thenVal:frT, nowVal:frN, unit:'billion hectares', dec:2, dataKey:'forest', color:'#52a96e', fill:'rgba(82,169,110,.07)', barThen:frT/5*100, barNow:frN/5*100, barColor:'#52a96e', badge:`−${frLost.toFixed(0)}M ha`, badgeClass:'down', sting:`${frLost.toFixed(0)} million hectares of forest gone since ${birthYear}.`, thermos:[{label:'Birth',val:frT/5,color:'#52a96e'},{label:'Now',val:frN/5,color:'rgba(82,169,110,.4)'}] },
    { icon:'👥', tag:'Humanity', title:'World Population', accent:'#9b6fcc', thenVal:ppT, nowVal:ppN, unit:'billion people', dec:2, dataKey:'pop', color:'#9b6fcc', fill:'rgba(155,111,204,.07)', barThen:ppT/9*100, barNow:ppN/9*100, barColor:'#9b6fcc', badge:`+${(ppN-ppT).toFixed(2)}B`, badgeClass:'up', sting:`${(ppN-ppT).toFixed(2)} billion more people share this planet than when you were born.`, thermos:[{label:'Birth',val:ppT/9,color:'rgba(155,111,204,.6)'},{label:'Now',val:ppN/9,color:'#9b6fcc'}] },
    { icon:'🌊', tag:'Oceans', title:'Sea Level Rise', accent:'#3a8fcc', thenVal:slT, nowVal:slN, unit:'mm above 1900', dec:0, dataKey:'sea', color:'#3a8fcc', fill:'rgba(58,143,204,.07)', barThen:slT/220*100, barNow:slN/220*100, barColor:'#3a8fcc', badge:`+${(slN-slT).toFixed(0)} mm`, badgeClass:'up', sting:`Seas have risen ${(slN-slT).toFixed(0)}mm in your lifetime, reshaping coastlines and threatening hundreds of millions of homes.`, thermos:[{label:'Birth',val:slT/220,color:'rgba(58,143,204,.5)'},{label:'Now',val:slN/220,color:'#3a8fcc'}] },
  ];
}

export default function MetricCards({ birthYear, country, futureMode, parisMode }) {
  const metrics = getMetrics(birthYear, country);
  return (
    <section style={{padding:'1rem 1.5rem 4rem',maxWidth:1100,margin:'0 auto'}}>
      <div className="section-tag mono rv">◈ &nbsp; Planetary Vital Signs &nbsp; ◈</div>
      <div className="cards-grid">
        {metrics.map((m, i) => (
          <MetricCard
            key={m.dataKey}
            m={m}
            birthYear={birthYear}
            parisMode={parisMode}
            futureMode={futureMode}
            delay={i * 0.07}
          />
        ))}
      </div>
    </section>
  );
}
