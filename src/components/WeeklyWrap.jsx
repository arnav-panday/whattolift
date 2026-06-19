import React, { useState, useEffect } from 'react';
import { getWeekKey, getLastWeekKey, PLAN } from '../lib/data';

export function WeeklyWrap({ onClose, doneExercises, weightLogs }) {
  const [slide, setSlide] = useState(0);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Calculate weekly stats
    const cWk = getWeekKey();
    let workoutsDone = 0;
    let totalVolume = 0;
    let totalSets = 0;
    let prs = 0;

    for (let i = 0; i < 7; i++) {
      const key = `${cWk}_day${i}`;
      if (doneExercises[key] && doneExercises[key].length > 0) {
        workoutsDone++;
      }
    }

    // Rough volume calculation for this week
    const now = Date.now();
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;
    
    Object.values(weightLogs).forEach(logs => {
      logs.forEach(log => {
        if (log.d >= oneWeekAgo && log.sets_data) {
          log.sets_data.forEach(set => {
            if (set.weight > 0 && set.reps > 0) {
              totalVolume += (set.weight * set.reps);
              totalSets++;
            }
          });
        }
      });
    });

    setStats({ workoutsDone, totalVolume, totalSets });
  }, [doneExercises, weightLogs]);

  useEffect(() => {
    const t = setInterval(() => {
      setSlide(s => {
        if (s >= 3) {
          clearInterval(t);
          return s;
        }
        return s + 1;
      });
    }, 4000);
    return () => clearInterval(t);
  }, []);

  if (!stats) return null;

  const slides = [
    {
      eyebrow: "WEEK IN REVIEW",
      headline: `You crushed <em>${stats.workoutsDone}</em> workouts this week.`,
      sub: "Consistency is the only metric that matters.",
      emoji: "🔥"
    },
    {
      eyebrow: "THE GRIND",
      headline: `<em>${stats.totalSets}</em> sets completed.`,
      sub: "Every single set is a deposit into your future self.",
      emoji: "🦍"
    },
    {
      eyebrow: "TOTAL VOLUME",
      headline: `<em>${(stats.totalVolume / 1000).toFixed(1)}k</em> kg lifted.`,
      sub: "That's the equivalent of lifting a car. Multiple times.",
      emoji: "🚀"
    },
    {
      eyebrow: "WHAT'S NEXT",
      headline: "Rest. Recover. <em>Repeat.</em>",
      sub: "See you on Monday.",
      emoji: "🔋"
    }
  ];

  const current = slides[slide];

  return (
    <div id="wrap-overlay" onClick={onClose}>
      <div className="wrap-bg-circles">
        <div className="wrap-circle" style={{width: '60vw', height: '60vw', top: '-10%', left: '-10%', background: 'radial-gradient(circle, rgba(201,169,110,0.15) 0%, rgba(0,0,0,0) 70%)'}}></div>
        <div className="wrap-circle" style={{width: '80vw', height: '80vw', bottom: '-20%', right: '-20%', background: 'radial-gradient(circle, rgba(76,175,125,0.1) 0%, rgba(0,0,0,0) 70%)', animationDelay: '1s'}}></div>
      </div>
      
      <div className="wrap-content" key={slide}>
        <div className="wrap-slide">
          <span className="wrap-emoji">{current.emoji}</span>
          <div className="wrap-eyebrow">{current.eyebrow}</div>
          <div className="wrap-headline" dangerouslySetInnerHTML={{__html: current.headline}}></div>
          <div className="wrap-sub">{current.sub}</div>
        </div>
        
        {slide === 3 && (
          <div className="wrap-nav" style={{justifyContent: 'center'}}>
            <button className="wrap-btn primary" onClick={onClose}>Close</button>
          </div>
        )}
      </div>

      <div className="wrap-dots" style={{position: 'absolute', bottom: '40px'}}>
        {slides.map((_, i) => (
          <div key={i} className={`wrap-dot-nav ${i === slide ? 'active' : ''}`} />
        ))}
      </div>
    </div>
  );
}
