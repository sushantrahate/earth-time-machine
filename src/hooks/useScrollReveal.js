import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          // Animate counters
          entry.target.querySelectorAll('[data-count]').forEach(el => {
            const to  = parseFloat(el.dataset.to);
            const dec = parseInt(el.dataset.dec || '0');
            const dur = 1600;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min((now - start) / dur, 1);
              const ease = 1 - Math.pow(1 - p, 4);
              el.textContent = (to * ease).toFixed(dec);
              if (p < 1) requestAnimationFrame(tick);
              else el.textContent = to.toFixed(dec);
            };
            requestAnimationFrame(tick);
          });
          // Bars + thermos
          setTimeout(() => {
            entry.target.querySelectorAll('.cbar-fill').forEach(b => {
              if (b.dataset.w) b.style.width = b.dataset.w + '%';
            });
            entry.target.querySelectorAll('.thermo-fill').forEach(f => {
              if (f.dataset.h) f.style.height = f.dataset.h + '%';
            });
          }, 200);
          // Stings
          setTimeout(() => {
            entry.target.querySelectorAll('.sting').forEach(s => s.classList.add('show'));
          }, 1400);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.rv').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  });
}
