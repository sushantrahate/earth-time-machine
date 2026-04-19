import { useEffect, useRef } from 'react';

export default function Transition({ year }) {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 180; canvas.height = 180;
    const cx = 90, cy = 90, r = 72;
    let t = 0, raf;

    const draw = () => {
      ctx.clearRect(0, 0, 180, 180);
      t += 0.015;
      const heat = Math.min(t / 3, 1);
      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
      g.addColorStop(0, `rgba(${Math.floor(17+heat*60)},${Math.floor(100-heat*60)},17,0.9)`);
      g.addColorStop(1, 'rgba(10,14,6,0.1)');
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = `rgba(109,191,136,${0.18+heat*0.12})`; ctx.lineWidth = 0.5;
      for (let lat = -80; lat <= 80; lat += 20) {
        const y2 = cy + Math.sin(lat*Math.PI/180)*r, x2 = Math.cos(lat*Math.PI/180)*r;
        ctx.beginPath(); ctx.moveTo(cx-x2,y2); ctx.lineTo(cx+x2,y2); ctx.stroke();
      }
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.strokeStyle = `rgba(78,158,107,${0.35+heat*0.25})`; ctx.lineWidth=1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx,cy,r+6,-Math.PI/2,-Math.PI/2+t*2,false);
      ctx.strokeStyle='rgba(61,136,184,.6)'; ctx.lineWidth=2; ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div id="trans" style={{position:'fixed',inset:0,zIndex:5000,background:'var(--bg)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1.5rem'}}>
      <canvas ref={canvasRef} style={{width:180,height:180}} />
      <div className="trans-year display">{year}</div>
      <div className="trans-label mono">Rewinding the planet…</div>
      <div className="trans-bar-wrap">
        <div className="trans-bar-fill" style={{width:'100%'}} />
      </div>
    </div>
  );
}
