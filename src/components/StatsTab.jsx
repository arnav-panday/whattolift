import React from 'react';
import { TrendingUp, Trophy, BarChart3 } from 'lucide-react';
import { PLAN } from '../lib/data';

export function StatsTab({ weightLogs }) {
  
  // Calculate total all-time volume
  let totalVolume = 0;
  let totalSets = 0;
  
  // Find PRs for key exercises
  // We'll scan through all exercises. For simplicity, let's just find the absolute max weight lifted for any exercise.
  const prs = [];

  Object.keys(weightLogs).forEach(exId => {
    const logs = weightLogs[exId];
    let maxWeight = 0;
    logs.forEach(log => {
      if (log.sets_data) {
        log.sets_data.forEach(s => {
          if (s.weight > 0 && s.reps > 0) {
            totalVolume += (s.weight * s.reps);
            totalSets++;
            if (s.weight > maxWeight) maxWeight = s.weight;
          }
        });
      }
    });

    if (maxWeight > 0) {
      // Find exercise name
      let exName = 'Unknown';
      Object.values(PLAN).forEach(day => {
        const found = day.exercises?.find(e => e.id === exId);
        if (found) exName = found.name;
      });
      
      prs.push({ id: exId, name: exName, weight: maxWeight });
    }
  });

  // Sort PRs to show heaviest first
  prs.sort((a, b) => b.weight - a.weight);
  const topPRs = prs.slice(0, 5); // top 5 heaviest lifts

  return (
    <div className="main" style={{paddingTop:'48px'}}>
      <div className="day-title" style={{marginBottom:'32px'}}>Your Stats</div>
      
      <div className="stat-box">
        <div className="stat-box-title" style={{display:'flex', alignItems:'center', gap:'6px'}}><BarChart3 size={14}/> All-Time Volume</div>
        <div className="stat-box-value">{(totalVolume / 1000).toFixed(1)}k <span style={{fontSize:'16px', color:'var(--text-soft)', fontFamily:'DM Sans'}}>kg</span></div>
        <div style={{fontSize:'12px', color:'var(--text-muted)'}}>across {totalSets} logged sets</div>
      </div>

      <div className="stat-box" style={{marginTop:'24px', background:'transparent', border:'none', padding:0}}>
        <div className="stat-box-title" style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'16px'}}><Trophy size={14}/> Top Lifts (PRs)</div>
        
        {topPRs.length === 0 ? (
          <div style={{color:'var(--text-muted)', fontSize:'13px'}}>Log some weights to see your PRs.</div>
        ) : (
          <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
            {topPRs.map((pr, i) => (
              <div key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'var(--surface)', padding:'14px 18px', borderRadius:'12px', border:'0.5px solid var(--border)'}}>
                <span style={{fontSize:'14px'}}>{pr.name}</span>
                <span style={{fontSize:'16px', fontWeight:500, color:'var(--text)'}}>{pr.weight} kg</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
