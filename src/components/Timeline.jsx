import { TIMELINE_EVENTS } from '../data/climate';

export default function Timeline({ birthYear }) {
  const events = TIMELINE_EVENTS.filter(e => e.year >= birthYear);

  return (
    <section id="timeline-section" className="rv">
      <div className="display" style={{fontFamily:'Fraunces,serif',fontSize:'1.9rem',fontWeight:700,color:'var(--cream)',textAlign:'center',marginBottom:'.5rem'}}>
        Milestones in Your Lifetime
      </div>
      <div className="serif" style={{fontStyle:'italic',color:'var(--text-sec)',textAlign:'center',fontSize:'.92rem',marginBottom:'3rem'}}>
        Key climate events mapped against the data
      </div>

      <div className="timeline-track">
        <div className="timeline-line" />
        {events.map((e, i) => {
          const isLeft = e.side === 'left';
          const content = (
            <>
              <div className="tevent-year display">{e.year}</div>
              <div className="tevent-marker mono">{e.label}</div>
              <div className="tevent-event">{e.text}</div>
              <div className="tevent-data mono" style={{color:'var(--amber)'}}>{e.data}</div>
            </>
          );
          return (
            <div key={i} className="tevent rv" style={{transitionDelay:`${i*0.06}s`}}>
              <div className={isLeft ? 'tevent-left' : 'tevent-right'} style={!isLeft ? {visibility:'hidden'} : {}}>
                {isLeft && content}
              </div>
              <div style={{display:'flex',justifyContent:'center',paddingTop:4}}>
                <div className="tevent-dot" />
              </div>
              <div className={isLeft ? 'tevent-right' : 'tevent-left'} style={isLeft ? {visibility:'hidden'} : {}}>
                {!isLeft && content}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
