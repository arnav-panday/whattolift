import React, { useState } from 'react';
import { CORE_LEVELS, PROGRESSION } from '../lib/data';
import { calcTodayGoal } from '../lib/progression';

export function ExerciseCard({ ex, isDone, weightLogs, onCheck, dayIdx, onLogWeight }) {
  const [expanded, setExpanded] = useState(false);
  const prog = PROGRESSION[ex.id] || {};
  const hasLog = weightLogs && weightLogs.length > 0;
  
  const goalData = calcTodayGoal(ex.id, ex.sets, weightLogs);
  
  let loggedSection = null;
  if (ex.isCore && CORE_LEVELS[ex.id]) {
    const levels = CORE_LEVELS[ex.id];
    const logLen = weightLogs ? weightLogs.length : 0;
    const levelIdx = Math.min(logLen > 0 ? Math.floor(logLen / 3) : 0, levels.length - 1);
    loggedSection = (
      <div className="core-level-card">
        <div className="core-level-label">Current level</div>
        <div className="core-level-text">{levels[levelIdx]}</div>
        {levelIdx < levels.length - 1 ? 
          <div className="wlc-sub" style={{marginTop:5}}>Next: {levels[levelIdx+1]}</div> : 
          <div className="wlc-sub" style={{marginTop:5, color:'var(--green)'}}>Max level reached 🏆</div>}
      </div>
    );
  } else if (hasLog && goalData && goalData.lastData && goalData.lastData.length > 0) {
    const lastSets = goalData.lastData;
    const maxWeight = Math.max(...lastSets.map(s => s.weight || 0));
    
    // Fallback for legacy logs
    if (lastSets.length === undefined) {
      loggedSection = (
        <div className="weight-logged-section">
          <div className="weight-section-label">Your progress</div>
          <div className="weight-live-grid">
            <div className="weight-live-card wlc-last">
              <div className="wlc-label">Last logged</div>
              <div className="wlc-value">{goalData.lastData.weight} {goalData.unit}</div>
            </div>
          </div>
        </div>
      );
    } else {
      const topSet = lastSets.find(s => s.weight === maxWeight) || lastSets[0];
      const goalClass = goalData.shouldProgress ? 'wlc-goal progress-ready' : (goalData.deload ? 'wlc-goal' : 'wlc-goal');
      const targetW = goalData.suggestedSets[0]?.weight;
      const targetR = goalData.suggestedSets[0]?.reps;
      
      loggedSection = (
        <div className="weight-logged-section">
          <div className="weight-section-label">Your progress</div>
          <div className="weight-live-grid">
            <div className="weight-live-card wlc-last">
              <div className="wlc-label">Last session top</div>
              <div className="wlc-value">{topSet.weight} {goalData.unit} × {topSet.reps}</div>
              <div className="wlc-sub">{lastSets.length} sets completed</div>
            </div>
            <div className={`weight-live-card ${goalClass}`} style={goalData.deload ? {borderColor:'var(--red)', background:'rgba(224,92,92,0.08)'} : {}}>
              <div className="wlc-label" style={goalData.deload ? {color:'var(--red)'} : {}}>Today's Target</div>
              <div className="wlc-value" style={goalData.deload ? {color:'var(--red)'} : {}}>{targetW} {goalData.unit}</div>
              {goalData.shouldProgress ? 
                <span className="wlc-progress-tag">↑ INCREASE WEIGHT</span> : 
                goalData.deload ? 
                <div className="wlc-sub" style={{color:'var(--red)'}}>↓ 10% DELOAD</div> :
                <div className="wlc-sub">Aim for {targetR} reps</div>}
            </div>
          </div>
        </div>
      );
    }
  } else if (hasLog) {
    const lastLog = weightLogs[weightLogs.length - 1];
    loggedSection = (
      <div className="weight-logged-section">
        <div className="weight-section-label">Your progress</div>
        <div className="weight-live-grid">
          <div className="weight-live-card wlc-last">
            <div className="wlc-label">Last logged</div>
            <div className="wlc-value">{lastLog.w} {prog.unit||'kg'}</div>
          </div>
        </div>
      </div>
    );
  }

  const handleCheck = (e) => {
    e.stopPropagation();
    if (isDone) {
      onCheck(ex.id, dayIdx, null, true); // untick
    } else {
      if (!prog || prog.type === 'core_bw') {
        onCheck(ex.id, dayIdx, null, false);
      } else {
        onLogWeight(ex, goalData, weightLogs ? weightLogs[weightLogs.length - 1] : null);
      }
    }
  };

  return (
    <div className={`exercise-card ${isDone ? 'done' : ''} ${ex.isCore ? 'core-card' : ''} ${expanded ? 'expanded' : ''}`}>
      <div className="exercise-header" onClick={() => setExpanded(!expanded)}>
        <div className={`check-wrap ${isDone ? 'checked' : ''}`} onClick={handleCheck}>
          <svg className="check-icon" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="exercise-info">
          <div className="exercise-name">{ex.name.replace('🎯 ', '')}{ex.isCore && <span className="core-tag">CORE</span>}</div>
          <div className="exercise-meta">{ex.sets} · Rest {ex.rest}</div>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          {hasLog && <div className="weight-logged-dot"></div>}
          <span className="expand-icon">▼</span>
        </div>
      </div>
      <div className="exercise-detail">
        <div className="detail-inner">
          <div className="weight-grid">
            <div className="weight-item start"><div className="weight-label">🟢 Starting</div><div className="weight-value">{ex.start}</div></div>
            <div className="weight-item avg"><div className="weight-label">🟡 Avg (Wk 4–6)</div><div className="weight-value">{ex.avg}</div></div>
            <div className="weight-item goal"><div className="weight-label">🏆 Goal (3 mo)</div><div className="weight-value">{ex.goal}</div></div>
          </div>
          {loggedSection}
          <div className="cue-text" style={{marginTop:14}}>💡 {ex.cue}</div>
        </div>
      </div>
    </div>
  );
}
