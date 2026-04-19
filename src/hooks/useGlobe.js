import { useEffect, useRef } from 'react';
import { interp, CO2 } from '../data/climate';

export function useGlobe(canvasRef, birthYear) {
  const animRef = useRef(null);
  const tRef    = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      // Use parent dimensions if canvas itself reports 0 (first paint)
      const parent = canvas.parentElement;
      const W = parent ? parent.offsetWidth  : window.innerWidth;
      const H = parent ? parent.offsetHeight : window.innerHeight;
      canvas.width  = W || window.innerWidth;
      canvas.height = H || window.innerHeight;
    }

    // ResizeObserver picks up CSS layout changes after mount
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas.parentElement || canvas);
    resize();
    window.addEventListener('resize', resize);

    function project(lat, lon, t) {
      const phi    = (lat * Math.PI) / 180;
      const lam    = (lon * Math.PI) / 180 + t * 0.35;
      const cosLat = Math.cos(phi);
      const x3d    = cosLat * Math.sin(lam);
      const y3d    = Math.sin(phi);
      const z3d    = cosLat * Math.cos(lam);
      if (z3d < -0.05) return null;
      return [x3d, y3d, z3d];
    }

    function draw(t) {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.68, cy = H * 0.5;
      const r  = Math.min(W, H) * 0.30;

      let heat = 0;
      if (birthYear && birthYear > 0) {
        const rise = interp(CO2, 2026) - interp(CO2, birthYear);
        heat = Math.min(rise / 90, 0.58);
      }

      const oR = Math.floor(18 + heat * 35);
      const oG = Math.floor(80 - heat * 30);
      const oB = Math.floor(145 - heat * 70);
      const lR = Math.floor(42 + heat * 90);
      const lG = Math.floor(88 - heat * 62);
      const lB = Math.floor(30 - heat * 10);
      const iceA  = Math.max(0.88 - heat * 0.55, 0.15);
      const atmA  = Math.max(0.22 - heat * 0.08, 0.08);

      // Atmosphere halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.82, cx, cy, r * 1.32);
      halo.addColorStop(0, 'transparent');
      halo.addColorStop(0.85, `rgba(${oR},${oG + 20},${oB},${atmA})`);
      halo.addColorStop(1, 'transparent');
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.32, 0, Math.PI * 2);
      ctx.fillStyle = halo; ctx.fill();

      // Ocean base
      const og = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.05, cx, cy, r);
      og.addColorStop(0, `rgba(${oR + 28},${oG + 28},${oB + 22},1)`);
      og.addColorStop(1, `rgba(${Math.max(oR-15,0)},${Math.max(oG-15,0)},${Math.max(oB-20,0)},1)`);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = og; ctx.fill();

      // Clip for continents
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();

      const land = `rgba(${lR},${lG},${lB},0.92)`;

      function fillPoly(coords, color) {
        let started = false;
        ctx.beginPath();
        for (const [la, lo] of coords) {
          const p = project(la, lo, t);
          if (!p) { started = false; continue; }
          const px = cx + p[0] * r, py = cy - p[1] * r;
          started ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          started = true;
        }
        ctx.closePath();
        ctx.fillStyle = color; ctx.fill();
      }

      // North America
      fillPoly([[70,-140],[72,-120],[68,-95],[65,-85],[60,-65],[50,-55],[45,-60],[40,-65],[35,-75],[28,-80],[25,-90],[20,-88],[16,-85],[10,-83],[8,-77],[16,-92],[20,-105],[22,-110],[30,-118],[38,-122],[48,-124],[58,-138],[70,-140]], land);
      // Greenland
      fillPoly([[83,-50],[80,-18],[72,-24],[68,-36],[72,-52],[80,-56],[83,-50]], land);
      // South America
      fillPoly([[10,-73],[5,-52],[0,-50],[-5,-35],[-20,-40],[-38,-58],[-55,-68],[-55,-64],[-35,-58],[-15,-38],[5,-50],[10,-73]], land);
      // Europe
      fillPoly([[70,30],[65,14],[58,5],[52,4],[48,0],[44,0],[40,3],[36,5],[36,14],[40,18],[46,13],[50,14],[54,9],[62,6],[65,14],[70,30]], land);
      // Africa
      fillPoly([[36,10],[30,32],[22,38],[12,44],[4,42],[-5,40],[-20,35],[-34,18],[-28,16],[-15,12],[-5,8],[5,2],[5,-5],[10,-15],[16,-15],[10,-14],[6,-4],[6,2],[4,18],[8,14],[16,13],[22,12],[28,10],[30,32],[36,10]], land);
      // Asia
      fillPoly([[70,30],[70,60],[70,100],[68,140],[58,160],[52,142],[48,135],[40,130],[32,120],[24,120],[18,110],[6,100],[2,104],[6,80],[10,78],[14,74],[18,72],[26,62],[26,56],[30,48],[30,40],[34,36],[40,36],[44,42],[52,42],[56,30],[64,30],[70,30]], land);
      // Australia
      fillPoly([[-14,130],[-16,136],[-20,148],[-26,152],[-32,152],[-38,146],[-38,140],[-34,118],[-22,114],[-14,130]], land);

      // Ice caps
      const ics = Math.max(0.18 - heat * 0.14, 0.04);
      const ng = ctx.createRadialGradient(cx, cy - r, 0, cx, cy - r, r * ics * 3);
      ng.addColorStop(0, `rgba(225,245,255,${iceA})`);
      ng.addColorStop(1, 'transparent');
      ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.82, r * ics * 2.8, r * ics * 1.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = ng; ctx.fill();
      const scs = Math.max(0.14 - heat * 0.08, 0.06);
      ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.86, r * scs * 2.4, r * scs * 0.9, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(215,238,255,${iceA * 0.85})`; ctx.fill();

      // Grid
      ctx.strokeStyle = `rgba(255,255,255,${0.06 - heat * 0.02})`; ctx.lineWidth = 0.5;
      [-60,-30,0,30,60].forEach(lat => {
        const phi = (lat * Math.PI) / 180;
        const yy = cy - Math.sin(phi) * r;
        const xr = Math.cos(phi) * r;
        ctx.beginPath(); ctx.ellipse(cx, yy, xr, xr * 0.08, 0, 0, Math.PI * 2); ctx.stroke();
      });

      // Heat tint
      if (heat > 0.25) {
        ctx.fillStyle = `rgba(180,80,20,${(heat - 0.25) * 0.35})`;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }

      // Specular
      const spec = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, 0, cx - r * 0.15, cy - r * 0.15, r * 0.55);
      spec.addColorStop(0, 'rgba(255,255,255,0.16)');
      spec.addColorStop(1, 'transparent');
      ctx.fillStyle = spec; ctx.fill();

      ctx.restore();

      // Rim
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${Math.floor(60+heat*140)},${Math.floor(140-heat*100)},${Math.floor(180-heat*140)},0.38)`;
      ctx.lineWidth = 2; ctx.stroke();

      // Orbit + satellite
      ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.15, r * 0.22, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(61,136,184,0.15)'; ctx.lineWidth = 0.8;
      ctx.setLineDash([3,7]); ctx.stroke(); ctx.setLineDash([]);
      const sa = t * 0.65;
      ctx.beginPath(); ctx.arc(cx + Math.cos(sa) * r * 1.15, cy + Math.sin(sa) * r * 0.22, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(90,170,212,0.85)'; ctx.fill();
    }

    function loop() {
      tRef.current += 0.008;
      draw(tRef.current);
      animRef.current = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      ro.disconnect();
    };
  }, [canvasRef, birthYear]);
}