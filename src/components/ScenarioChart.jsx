import { useEffect, useRef } from 'react';
import { CO2, PROJECTIONS, interp } from '../data/climate';

export default function ScenarioChart({ birthYear, scenario, onScenarioChange }) {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W   = canvas.width  = canvas.offsetWidth  * dpr;
    const H   = canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);
    const w = W / dpr, h = H / dpr;
    const pad = { top:20, right:20, bottom:35, left:50 };

    const startYear = Math.min(birthYear, 2026);
    const endYear   = 2100;
    const minCO2    = 300, maxCO2 = 1000;
    const toX = y => pad.left + (y - startYear) / (endYear - startYear) * (w - pad.left - pad.right);
    const toY = v => h - pad.bottom - (v - minCO2) / (maxCO2 - minCO2) * (h - pad.top - pad.bottom);

    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    [400,500,600,700,800,900].forEach(v => {
      ctx.beginPath(); ctx.moveTo(pad.left, toY(v)); ctx.lineTo(w - pad.right, toY(v)); ctx.stroke();
      ctx.fillStyle = 'rgba(184,168,152,.55)'; ctx.font = '9px DM Mono';
      ctx.fillText(v + '', 2, toY(v) + 3);
    });
    ctx.textAlign = 'center';
    [2030,2040,2050,2060,2070,2080,2090,2100].forEach(y => {
      ctx.beginPath(); ctx.moveTo(toX(y), pad.top); ctx.lineTo(toX(y), h - pad.bottom); ctx.stroke();
      ctx.fillStyle = 'rgba(184,168,152,.55)'; ctx.font = '9px DM Mono';
      ctx.fillText(y, toX(y), h - pad.bottom + 15);
    });
    ctx.textAlign = 'left';

    // Historical
    const historicalYears = Object.keys(CO2).map(Number).filter(y => y >= startYear && y <= 2026).sort((a,b)=>a-b);
    ctx.beginPath();
    historicalYears.forEach((y,i) => {
      i===0 ? ctx.moveTo(toX(y),toY(CO2[y])) : ctx.lineTo(toX(y),toY(CO2[y]));
    });
    ctx.strokeStyle = 'rgba(219,168,74,.85)'; ctx.lineWidth = 2; ctx.stroke();

    // Scenario lines
    const order = scenario === 'actual' ? ['actual']
      : scenario === 'paris'  ? ['paris','actual']
      : scenario === 'rcp45'  ? ['rcp45','actual','paris']
      : ['rcp85','actual','paris','rcp45'];

    order.forEach(key => {
      const sc     = PROJECTIONS[key];
      const pts    = Object.entries(sc.data).map(([y,v])=>[parseInt(y),v]).sort((a,b)=>a[0]-b[0]);
      const isMain = key === scenario;

      ctx.beginPath();
      ctx.moveTo(toX(2026), toY(CO2[2026]));
      pts.forEach(([y,v]) => { if (y > 2026) ctx.lineTo(toX(y), toY(v)); });
      ctx.strokeStyle = sc.color + (isMain ? 'ff' : '55');
      ctx.lineWidth   = isMain ? 2.5 : 1;
      if (!isMain) ctx.setLineDash([4,4]);
      ctx.stroke(); ctx.setLineDash([]);

      if (isMain) {
        ctx.beginPath();
        ctx.moveTo(toX(2026), toY(CO2[2026]));
        pts.forEach(([y,v]) => { if (y > 2026) ctx.lineTo(toX(y), toY(v)); });
        ctx.lineTo(toX(2100), toY(minCO2));
        ctx.lineTo(toX(2026), toY(minCO2));
        ctx.closePath();
        ctx.fillStyle = sc.color + '18'; ctx.fill();
        const last = pts[pts.length-1];
        ctx.fillStyle = sc.color; ctx.font = 'bold 9px DM Mono';
        ctx.fillText(last[1]+'ppm', toX(last[0])-35, toY(last[1])-6);
      }
    });

    // Birth marker
    ctx.beginPath();
    ctx.moveTo(toX(Math.max(birthYear,startYear)), pad.top);
    ctx.lineTo(toX(Math.max(birthYear,startYear)), h - pad.bottom);
    ctx.strokeStyle = 'rgba(109,191,136,.4)'; ctx.lineWidth=1; ctx.setLineDash([3,4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(109,191,136,.75)'; ctx.font='8px DM Mono'; ctx.textAlign='center';
    ctx.fillText('Born', toX(Math.max(birthYear,startYear)), pad.top+10);
    ctx.textAlign='left';

    // 1.5°C threshold
    ctx.beginPath(); ctx.moveTo(pad.left,toY(450)); ctx.lineTo(w-pad.right,toY(450));
    ctx.strokeStyle='rgba(78,158,107,.3)'; ctx.lineWidth=1; ctx.setLineDash([2,6]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='rgba(109,191,136,.65)'; ctx.font='8px DM Mono';
    ctx.fillText('1.5°C threshold ≈450ppm', w-pad.right-130, toY(450)-4);

  }, [birthYear, scenario]);

  const tabs = [
    { id:'actual', label:'📊 Actual Path' },
    { id:'paris',  label:'🌿 Paris 1.5°C' },
    { id:'rcp45',  label:'⚖️ Moderate Action' },
    { id:'rcp85',  label:'🔥 No Action' },
  ];

  const order = scenario === 'actual' ? ['actual']
    : scenario === 'paris'  ? ['paris','actual']
    : scenario === 'rcp45'  ? ['rcp45','actual','paris']
    : ['rcp85','actual','paris','rcp45'];

  return (
    <section className="rv" style={{padding:'3rem 1.5rem',maxWidth:900,margin:'0 auto',textAlign:'center'}}>
      <div className="section-tag mono">◈ &nbsp; What If? Scenarios &nbsp; ◈</div>
      <p className="serif" style={{color:'var(--fade)',fontStyle:'italic',textAlign:'center',marginBottom:'2rem',fontSize:'.9rem'}}>
        Explore how different policy choices change Earth's future trajectory
      </p>

      <div style={{display:'flex',gap:'.5rem',justifyContent:'center',flexWrap:'wrap',marginBottom:'2rem'}}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`scenario-tab${scenario===t.id ? ' active' : ''}`}
            onClick={() => onScenarioChange(t.id)}
          >{t.label}</button>
        ))}
      </div>

      <div className="scenario-display">
        <canvas ref={canvasRef} style={{width:'100%',height:220,display:'block'}} />

        <div style={{display:'flex',flexWrap:'wrap',gap:'.75rem',justifyContent:'center',marginTop:'1rem'}}>
          {order.map(key => (
            <div key={key} style={{display:'flex',alignItems:'center',gap:'.4rem',fontSize:'.58rem',color:'var(--text-sec)'}}>
              <div style={{width:8,height:8,borderRadius:'50%',background: PROJECTIONS[key].color + (key===scenario?'':'88'),flexShrink:0}} />
              {PROJECTIONS[key].label}
            </div>
          ))}
          <div style={{display:'flex',alignItems:'center',gap:'.4rem',fontSize:'.58rem',color:'var(--text-sec)'}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:'#dba84a',flexShrink:0}} />Historical
          </div>
        </div>

        <div className="scenario-verdict">{PROJECTIONS[scenario].verdict}</div>
      </div>
    </section>
  );
}
