import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { PLAN } from '../lib/data';

export function HistoryTab({ doneExercises, weightLogs }) {
  // Sort and group history
  const historyFeed = [];
  
  Object.keys(doneExercises).forEach(key => {
    // key looks like "week_2026_5_19_day1"
    const done = doneExercises[key];
    if (done.length === 0) return;
    
    const parts = key.split('_');
    if (parts.length < 4) return;
    
    // We can extract a rough date or just show the day index
    const dayStr = parts[parts.length - 1]; // "day1"
    const dayIdx = parseInt(dayStr.replace('day', ''));
    
    const planForDay = PLAN[dayIdx] || { name: 'Unknown' };
    
    // Calculate total volume for this session
    let totalVolume = 0;
    done.forEach(exId => {
      const logs = weightLogs[exId] || [];
      // naive approach: find logs that happened roughly near this week_key
      // For simplicity, we just look at the last log for volume calculation, or sum up sets_data
      const relevantLogs = logs.filter(l => l.day === dayIdx);
      if (relevantLogs.length > 0) {
        const last = relevantLogs[relevantLogs.length - 1];
        if (last.sets_data) {
          last.sets_data.forEach(s => {
            if (s.weight && s.reps) totalVolume += s.weight * s.reps;
          });
        }
      }
    });

    historyFeed.push({
      key,
      dayIdx,
      title: planForDay.name,
      completed: done.length,
      volume: totalVolume,
      // Sort by week prefix conceptually (reversing string sort handles yyyy_m_d decently)
      rawStr: key
    });
  });

  historyFeed.sort((a, b) => b.rawStr.localeCompare(a.rawStr));

  return (
    <div className="main" style={{paddingTop:'48px'}}>
      <div className="day-title" style={{marginBottom:'32px'}}>Your History</div>
      
      {historyFeed.length === 0 ? (
        <div style={{textAlign:'center', padding:'60px 20px', color:'var(--text-muted)'}}>
          <Calendar size={48} style={{margin:'0 auto 16px', opacity:0.3}} />
          <div>No workouts logged yet.</div>
          <div style={{fontSize:'12px', marginTop:'8px'}}>Your completed sessions will appear here.</div>
        </div>
      ) : (
        <div className="history-feed">
          {historyFeed.map(feed => (
            <div key={feed.key} className="history-card">
              <div className="history-title">{feed.title}</div>
              <div className="history-metrics">
                <span style={{display:'flex', alignItems:'center', gap:'4px'}}><CheckCircle2 size={14} color="var(--green)"/> {feed.completed} exercises</span>
                {feed.volume > 0 && <span style={{color:'var(--gold)'}}>Volume: {(feed.volume/1000).toFixed(1)}k kg</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
