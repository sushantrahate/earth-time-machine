import { useState } from 'react';
import { interp, CO2, TEMP, ICE, FOREST } from '../data/climate';

export default function ShareCard({ birthYear, country, onReset }) {
  const [embedOpen, setEmbedOpen] = useState(false);
  const [copiedFacts, setCopiedFacts] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const co2T   = interp(CO2,  birthYear).toFixed(1);
  const co2N   = (CO2[2026] || 427).toFixed(1);
  const tempR  = ((TEMP[2026] || 1.25) - interp(TEMP, birthYear)).toFixed(2);
  const icT    = interp(ICE,  Math.max(birthYear, 1979));
  const icN    = ICE[2026] || 4.5;
  const iceLost = ((icT - icN) / icT * 100).toFixed(0);
  const frLost  = ((interp(FOREST, birthYear) - (FOREST[2026] || 4.14)) * 1000).toFixed(0);

  const copyFacts = () => {
    const text = [
      `🌍 Earth Day 2026 — My planet report card:`, ``,
      `Born: ${birthYear} · Country: ${country}`,
      `CO₂: ${co2T} → ${co2N} ppm`,
      `Temp rise: +${tempR}°C`,
      `Arctic ice: −${iceLost}% lost`,
      `Forest lost: ${frLost}M hectares`, ``,
      `#EarthDay2026 #WhatDidEarthLookLike`, `earth-time-machine.vercel.app`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopiedFacts(true);
      setTimeout(() => setCopiedFacts(false), 2200);
    });
  };

  const embedCode = `<!-- Earth Time Machine: Born ${birthYear} -->
<iframe
  src="https://earth-time-machine.vercel.app/embed?year=${birthYear}"
  width="400" height="280" frameborder="0"
  style="border-radius:8px;border:1px solid rgba(78,158,107,.35)"
  title="My Climate Report Card: Born ${birthYear}"
  loading="lazy"
></iframe>
<!-- CO₂ in ${birthYear}: ${co2T} ppm → 2026: ${co2N} ppm | Temp rise: +${tempR}°C -->`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode).then(() => {
      setCopiedEmbed(true);
      setTimeout(() => setCopiedEmbed(false), 2000);
    });
  };

  const downloadCard = () => {
    const card = document.getElementById('share-card-el');
    if (!card || !window.html2canvas) return;
    setDownloading(true);
    window.html2canvas(card, { backgroundColor:'#1e2818', scale:2, logging:false }).then(canvas => {
      const link = document.createElement('a');
      link.download = `earth-born-${birthYear}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setDownloading(false);
    }).catch(() => setDownloading(false));
  };

  return (
    <section style={{padding:'4rem 1.5rem',maxWidth:620,margin:'0 auto'}}>
      <div className="section-tag mono rv">◈ &nbsp; Your Earth Identity Card &nbsp; ◈</div>

      <div className="share-card rv" id="share-card-el" style={{transitionDelay:'.1s'}}>
        <div className="share-inner">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem'}}>
            <div>
              <div className="mono" style={{fontSize:'.55rem',letterSpacing:'.3em',color:'var(--amber)'}}>BORN INTO EARTH</div>
              <div className="display" style={{fontSize:'3rem',fontWeight:900,color:'var(--cream)',lineHeight:1}}>{birthYear}</div>
              <div className="mono" style={{fontSize:'.6rem',color:'var(--fade)',marginTop:'.2rem'}}>{country}</div>
            </div>
            <div style={{fontSize:'2.5rem'}}>🌍</div>
          </div>

          <div className="share-stat-grid">
            <div className="share-stat">
              <div className="share-stat-label mono">CO₂ THEN → NOW</div>
              <div className="share-stat-value display">
                {co2T} → <span style={{color:'#e74c3c'}}>{co2N}</span>
                <span style={{fontSize:'.7rem',color:'var(--fade)'}}> ppm</span>
              </div>
            </div>
            <div className="share-stat">
              <div className="share-stat-label mono">TEMP RISE</div>
              <div className="share-stat-value display" style={{color:'#e74c3c'}}>+{tempR}°C warmer</div>
            </div>
            <div className="share-stat">
              <div className="share-stat-label mono">ARCTIC ICE LOST</div>
              <div className="share-stat-value display" style={{color:'var(--ice)'}}>−{iceLost}%</div>
            </div>
            <div className="share-stat">
              <div className="share-stat-label mono">FOREST LOST</div>
              <div className="share-stat-value display" style={{color:'var(--green)'}}>{frLost}M ha</div>
            </div>
          </div>

          <div style={{height:1,background:'linear-gradient(90deg,transparent,rgba(78,158,107,.2),transparent)',marginBottom:'1rem'}} />
          <div className="mono" style={{fontSize:'.52rem',color:'rgba(122,106,90,.4)',textAlign:'center'}}>
            earth-time-machine.vercel.app · Earth Day 2026 · #WhatDidEarthLookLike
          </div>
        </div>
      </div>

      <div style={{display:'flex',gap:'.75rem',flexWrap:'wrap',justifyContent:'center',marginTop:'1.5rem'}}>
        <button className="btn-ghost" onClick={copyFacts}>{copiedFacts ? '✓ Copied!' : '📋 Copy Facts'}</button>
        <button className="btn-ghost" onClick={downloadCard} disabled={downloading}>{downloading ? '⏳ Rendering…' : '📥 Download Card'}</button>
        <button className="btn-ghost" onClick={() => setEmbedOpen(o => !o)}>{'</>'} {embedOpen ? 'Hide Code' : 'Get Embed Code'}</button>
        <button className="btn-ghost" onClick={onReset}>↩ Try Another Year</button>
      </div>

      {embedOpen && (
        <div style={{marginTop:'1.2rem',background:'rgba(0,0,0,.4)',border:'1px solid rgba(78,158,107,.15)',borderRadius:4,padding:'1rem'}}>
          <div className="mono" style={{fontSize:'.55rem',color:'var(--fade)',marginBottom:'.5rem',letterSpacing:'.2em'}}>EMBED CODE</div>
          <pre style={{fontSize:'.62rem',color:'var(--green-lt)',wordBreak:'break-all',whiteSpace:'pre-wrap',lineHeight:1.7}}>{embedCode}</pre>
          <button className="btn-ghost" style={{marginTop:'.75rem',fontSize:'.58rem'}} onClick={copyEmbed}>
            {copiedEmbed ? '✓ Copied!' : '📋 Copy Embed'}
          </button>
        </div>
      )}
    </section>
  );
}
