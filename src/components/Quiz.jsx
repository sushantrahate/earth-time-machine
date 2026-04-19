import { useState, useMemo } from 'react';
import { QUIZ_QUESTIONS } from '../data/climate';

function Toast({ msg, type }) {
  return (
    <div style={{position:'fixed',bottom:'2rem',right:'1.5rem',zIndex:99990,fontFamily:'DM Mono,monospace',fontSize:'.68rem',letterSpacing:'.1em',padding:'.7rem 1.2rem',borderRadius:4,background: type==='success' ? 'rgba(30,40,26,.95)' : 'rgba(40,24,18,.95)',border: type==='success' ? '1px solid rgba(78,158,107,.55)' : '1px solid rgba(192,64,48,.45)',color: type==='success' ? 'var(--green-lt)' : '#e07868'}}>
      {msg}
    </div>
  );
}

export default function Quiz({ birthYear }) {
  const questions = useMemo(() => [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 4), [birthYear]);
  const [answers,  setAnswers]  = useState({});
  const [toast,    setToast]    = useState(null);
  const [done,     setDone]     = useState(false);

  const score = Object.values(answers).filter(a => a.correct).length;

  const answer = (qi, oi, correct, explain) => {
    if (answers[qi]) return;
    const isCorrect = oi === correct;
    const next = { ...answers, [qi]: { chosen: oi, correct: isCorrect } };
    setAnswers(next);

    setToast({ msg: isCorrect ? `✓ Correct! +1` : `✗ ${explain.slice(0,42)}…`, type: isCorrect ? 'success' : 'warn' });
    setTimeout(() => setToast(null), 2200);

    if (Object.keys(next).length === questions.length) {
      setTimeout(() => setDone(true), 600);
    }
  };

  const reset = () => { setAnswers({}); setDone(false); };

  const msgs = [
    'Keep learning — every bit helps 🌱',
    'Good start! The planet thanks you 🌿',
    'Solid knowledge! 🌍',
    'Excellent! You\'re a climate champion 🏆',
    'Perfect score! You truly know your planet 🌎',
  ];

  return (
    <section style={{padding:'1rem 0 3rem'}}>
      <div className="section-tag mono rv">◈ &nbsp; Climate Knowledge Quiz &nbsp; ◈</div>
      <div style={{padding:'0 1.5rem',maxWidth:680,margin:'0 auto'}}>

        {/* Score bar */}
        <div className="quiz-score-bar">
          <span className="mono" style={{fontSize:'.6rem',color:'var(--text-sec)'}}>Score</span>
          <div className="quiz-score-track">
            <div className="quiz-score-fill" style={{width: `${(score / questions.length) * 100}%`}} />
          </div>
          <span className="mono" style={{fontSize:'.6rem',color:'var(--green-lt)'}}>{score} / {Object.keys(answers).length}</span>
        </div>

        {questions.map((q, qi) => {
          const ans = answers[qi];
          return (
            <div key={qi} className="quiz-q rv" style={{transitionDelay:`${qi*0.08}s`}}>
              <div className="quiz-q-text serif">Q{qi+1}. {q.q}</div>
              <div className="quiz-opts">
                {q.opts.map((opt, oi) => {
                  let cls = 'quiz-opt';
                  if (ans) {
                    if (oi === q.ans)    cls += ' quiz-correct';
                    else if (oi === ans.chosen && !ans.correct) cls += ' quiz-wrong';
                  }
                  return (
                    <button
                      key={oi}
                      className={cls}
                      disabled={!!ans}
                      onClick={() => answer(qi, oi, q.ans, q.explain)}
                    >
                      <span className="quiz-opt-letter">{'ABCD'[oi]}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {ans && (
                <div className="quiz-explain show">{q.explain}</div>
              )}
            </div>
          );
        })}

        {done && (
          <div className="quiz-result">
            <div className="quiz-result-score display">{score} / {questions.length}</div>
            <div className="serif" style={{fontSize:'1rem',color:'var(--text-sec)',fontStyle:'italic',marginBottom:'1rem',lineHeight:1.7}}>
              {msgs[Math.min(Math.floor(score / questions.length * 5), 4)]}
            </div>
            <button className="btn-ghost" onClick={reset}>↻ Try Again</button>
          </div>
        )}
      </div>

      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </section>
  );
}
