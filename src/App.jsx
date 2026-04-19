import { useState, useEffect,  useCallback } from 'react';
import { useSound } from './hooks/useSound';
import { useScrollReveal } from './hooks/useScrollReveal';
import { interp, CO2 } from './data/climate';

import Hero from './components/Hero';
import Transition from './components/Transition';
import ShockSection from './components/ShockSection';
import Toolbar from './components/Toolbar';
import CountryPanel from './components/CountryPanel';
import Scrubber from './components/Scrubber';
import ScenarioChart from './components/ScenarioChart';
import MetricCards from './components/MetricCards';
import CompareSection from './components/CompareSection';
import Quiz from './components/Quiz';
import Timeline from './components/Timeline';
import ShareCard from './components/ShareCard';

export default function App() {
  const [birthYear,      setBirthYear]      = useState(0);
  const [revealed,       setRevealed]       = useState(false);
  const [transitioning,  setTransitioning]  = useState(false);
  const [country,        setCountry]        = useState('World');
  const [futureMode,     setFutureMode]     = useState(false);
  const [parisMode,      setParisMode]      = useState(false);
  const [scenario,       setScenario]       = useState('actual');
  const [sliderYear,     setSliderYear]      = useState(1985);

  const { soundOn, toggle: toggleSound, updatePitch } = useSound();
  useScrollReveal();

  // Cursor
  useEffect(() => {
    const dot  = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    const onMove = e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    };
    const track = () => {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(track);
    };
    document.addEventListener('mousemove', onMove);
    track();
    const over = e => { if (e.target.closest('button,input,select,.mcard,a')) document.body.classList.add('cursor-big'); };
    const out  = e => { if (e.target.closest('button,input,select,.mcard,a')) document.body.classList.remove('cursor-big'); };
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
    };
  }, []);

  const handleReset = useCallback(() => {
    setRevealed(false);
    setBirthYear(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard nav
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape' && revealed) { handleReset(); return; }
      if ((e.key === 's' || e.key === 'S') && document.activeElement.tagName !== 'INPUT') toggleSound();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [revealed, toggleSound]);

  const handleReveal = useCallback((year) => {
    const y = Math.max(1950, Math.min(2010, year));
    setBirthYear(y);
    setTransitioning(true);
    setTimeout(() => {
      setRevealed(true);
      setSliderYear(y);
      setTransitioning(false);
      setTimeout(() => {
        document.getElementById('shock')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 2000);
  }, []);

  

  const handleSlider = useCallback((year) => {
    setSliderYear(year);
    if (soundOn) updatePitch(interp(CO2, year));
  }, [soundOn, updatePitch]);

  const handleCountryChange = useCallback((c) => {
    setCountry(c);
    if (c !== 'World') {
      setTimeout(() => {
        document.getElementById('country-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />

      <Hero birthYear={birthYear} onReveal={handleReveal} />

      {transitioning && <Transition year={birthYear} />}

      {revealed && (
        <>
          <ShockSection birthYear={birthYear} />

          <Toolbar
            country={country}
            onCountryChange={handleCountryChange}
            futureMode={futureMode}
            onToggleFuture={() => setFutureMode(f => !f)}
            parisMode={parisMode}
            onToggleParis={() => setParisMode(p => !p)}
            soundOn={soundOn}
            onToggleSound={toggleSound}
          />

          {country !== 'World' && (
            <CountryPanel country={country} birthYear={birthYear} />
          )}

          <div className="divider" />

          <Scrubber
            birthYear={birthYear}
            sliderYear={sliderYear}
            onSlider={handleSlider}
          />

          <div className="divider" />

          <ScenarioChart
            birthYear={birthYear}
            scenario={scenario}
            onScenarioChange={setScenario}
          />

          <div className="divider" />

          <MetricCards
            birthYear={birthYear}
            country={country}
            futureMode={futureMode}
            parisMode={parisMode}
          />

          <div className="divider" />

          <CompareSection birthYear={birthYear} country={country} />

          <div className="divider" />

          <Quiz birthYear={birthYear} />

          <div className="divider" />

          <Timeline birthYear={birthYear} />

          <div className="divider" />

          <ShareCard
            birthYear={birthYear}
            country={country}
            onReset={handleReset}
          />

          <footer>
            <div className="mono" style={{fontSize:'.6rem',color:'var(--fade)',letterSpacing:'.2em'}}>DATA SOURCES</div>
            <div className="footer-sources mono">
              <div>CO₂ — NOAA / NASA GISS Mauna Loa</div>
              <div>Temperature — NASA GISTEMP v4</div>
              <div>Arctic Ice — NSIDC Sea Ice Index</div>
              <div>Forest — FAO FRA 2025</div>
              <div>Population — UN World Population Prospects</div>
              <div>Sea Level — CSIRO / Church & White 2011</div>
            </div>
            <div className="mono" style={{fontSize:'.6rem',color:'rgba(122,106,90,.35)',marginTop:'2rem',letterSpacing:'.15em'}}>
              Built for{' '}
              <a
                href="https://dev.to/devchallenge"
                target="_blank"
                rel="noopener noreferrer"
                style={{color:'var(--green-lt)',textDecoration:'none',borderBottom:'1px solid rgba(109,191,136,.3)'}}
              >
                DEV Weekend Challenge
              </a>
              {' '}· Earth Day Edition 2026 · #EarthDayChallenge
            </div>
          </footer>
        </>
      )}
    </>
  );
}