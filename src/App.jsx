import React, { useState, useEffect } from 'react';
import { Dumbbell, CalendarDays, BarChart3, Settings } from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase, getSessionId } from './lib/supabase';
import { PLAN, QUOTES, getWeekKey, getLastWeekKey, PROGRESSION } from './lib/data';
import { ExerciseCard } from './components/ExerciseCard';
import { WeightModal } from './components/WeightModal';
import { WeeklyWrap } from './components/WeeklyWrap';
import { RestTimer } from './components/RestTimer';
import { HistoryTab } from './components/HistoryTab';
import { StatsTab } from './components/StatsTab';

export default function App() {
  const [currentTab, setCurrentTab] = useState('workout'); // workout, history, stats
  const [currentDay, setCurrentDay] = useState(new Date().getDay());
  const [loading, setLoading] = useState(true);
  const [doneExercises, setDoneExercises] = useState({});
  const [weightLogs, setWeightLogs] = useState({});
  const [modalState, setModalState] = useState({ open: false, ex: null, goalData: null, lastLog: null });
  const [showWrap, setShowWrap] = useState(false);
  const [restTimer, setRestTimer] = useState({ active: false, seconds: 0 });
  const [toasts, setToasts] = useState([]);
  
  const today = new Date().getDay();
  const sessionId = getSessionId();

  const triggerToast = (msg) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  useEffect(() => {
    async function loadData() {
      const cWk = getWeekKey();
      const lWk = getLastWeekKey();
      try {
        const [{ data: wLogs }, { data: cEx }] = await Promise.all([
          supabase.from('weight_logs').select('*').eq('user_id', sessionId).order('created_at', { ascending: true }),
          supabase.from('completed_exercises').select('*').eq('user_id', sessionId)
        ]);
        
        const newW = {};
        if (wLogs) {
          wLogs.forEach(r => {
            if (!newW[r.exercise_id]) newW[r.exercise_id] = [];
            newW[r.exercise_id].push({ 
              w: r.weight, 
              d: new Date(r.created_at).getTime(), 
              day: r.day_index,
              sets_data: r.sets_data || []
            });
          });
        }
        
        const newE = {};
        if (cEx) {
          cEx.forEach(r => {
            newE[r.week_key] = r.exercises;
          });
        }
        
        setWeightLogs(newW);
        setDoneExercises(newE);
      } catch(e) {
        console.error(e);
      }
      setLoading(false);
    }
    loadData();
  }, [sessionId]);

  const toggleEx = async (exId, dayIdx, setsData = null, isUntick = false) => {
    const key = getWeekKey() + '_day' + dayIdx;
    let done = [...(doneExercises[key] || [])];
    
    if (isUntick) {
      done = done.filter(x => x !== exId);
    } else {
      if (!done.includes(exId)) {
        done.push(exId);
        // Celebration on completion
        if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
        triggerToast("Exercise completed! 💪");
        
        // Start rest timer automatically if not unticking
        const exData = PLAN[dayIdx].exercises.find(e => e.id === exId);
        if (exData) {
          let secs = 90;
          if (exData.rest.includes('3 min')) secs = 180;
          else if (exData.rest.includes('2 min') || exData.rest.includes('2-3 min') || exData.rest.includes('2–3 min')) secs = 120;
          else if (exData.rest.includes('60 sec')) secs = 60;
          setRestTimer({ active: true, seconds: secs });
        }
      }
      
      if (setsData !== null) {
        const maxWeight = Math.max(...setsData.map(s => s.weight));
        const newW = { ...weightLogs };
        if (!newW[exId]) newW[exId] = [];
        newW[exId].push({ w: maxWeight, d: Date.now(), day: dayIdx, sets_data: setsData });
        if (newW[exId].length > 20) newW[exId] = newW[exId].slice(-20);
        setWeightLogs(newW);
        supabase.from('weight_logs').insert([{ 
          user_id: sessionId, 
          exercise_id: exId, 
          weight: maxWeight, 
          day_index: dayIdx,
          sets_data: setsData
        }]).then();
      }
    }
    
    setDoneExercises(prev => ({ ...prev, [key]: done }));
    supabase.from('completed_exercises').upsert({
      user_id: sessionId, week_key: key, exercises: done, created_at: new Date().toISOString()
    }, { onConflict: 'user_id, week_key' }).then();
  };

  const handleModalSave = (sets) => {
    toggleEx(modalState.ex.id, currentDay, sets, false);
    setModalState({ open: false, ex: null, goalData: null, lastLog: null });
  };

  const handleModalSkip = () => {
    toggleEx(modalState.ex.id, currentDay, null, false);
    setModalState({ open: false, ex: null, goalData: null, lastLog: null });
  };

  if (loading) return <div style={{padding:40, color:'white', textAlign:'center', marginTop:'50px'}}>Loading...</div>;

  const plan = PLAN[currentDay];
  const currentKey = getWeekKey() + '_day' + currentDay;
  const doneToday = doneExercises[currentKey] || [];
  const pct = plan.exercises.length > 0 ? Math.round((doneToday.length / plan.exercises.length) * 100) : 0;
  
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const badgeMap = { push: 'badge-push', pull: 'badge-pull', legs: 'badge-legs', rest: 'badge-rest' };

  return (
    <>
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">{t.msg}</div>
        ))}
      </div>

      <div className={`tab-content ${currentTab === 'workout' ? 'active' : ''}`}>
        <div className="header">
          <div className="header-top">
            <span className="logo">Train</span>
            <button className="week-toggle" onClick={() => setShowWrap(true)}>Weekly Wrap</button>
          </div>
          <div className="day-selector">
            {days.map((d, i) => (
              <button key={i} className={`day-pill ${i === currentDay ? 'active' : ''} ${i === today ? 'today-marker' : ''}`} onClick={() => setCurrentDay(i)}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="main">
          <div className="day-hero">
            <div className="day-label">{currentDay === today ? 'Today' : dayNames[currentDay]}</div>
            <div className="day-title">{plan.name} <span className={`session-badge ${badgeMap[plan.type] || 'badge-rest'}`}>{plan.type.toUpperCase()}</span></div>
            {plan.focus && <div className="day-subtitle">{plan.focus}</div>}
          </div>

          {plan.exercises.length > 0 && (
            <div className="progress-bar-wrap">
              <div className="progress-top">
                <span>{doneToday.length} / {plan.exercises.length} exercises done</span>
                <span>{pct}%</span>
              </div>
              <div className="progress-track"><div className="progress-fill" style={{width: `${pct}%`}}></div></div>
            </div>
          )}

          <div className="quote-bar">
            <div className="quote-text">"{QUOTES[currentDay % QUOTES.length]}"</div>
          </div>

          <div className="exercises-list">
            {plan.type === 'rest' ? (
              <div className="rest-card">
                <span className="rest-icon">🌙</span>
                <div className="rest-title">Rest Day</div>
                <p className="rest-text">Today is full recovery. Sleep in. Walk if you want. Stretch. The muscle is built during rest — this day is as important as the others.</p>
              </div>
            ) : (
              plan.exercises.map((ex, i) => {
                const isCoreDivider = ex.isCore && (i === 0 || !plan.exercises[i-1].isCore);
                return (
                  <React.Fragment key={ex.id}>
                    {isCoreDivider && (
                      <div className="core-divider">
                        <div className="core-divider-line"></div>
                        <span className="core-divider-label">Core · ~8 min</span>
                        <div className="core-divider-line"></div>
                      </div>
                    )}
                    <ExerciseCard 
                      ex={ex} 
                      isDone={doneToday.includes(ex.id)} 
                      weightLogs={weightLogs[ex.id]} 
                      dayIdx={currentDay}
                      onCheck={(exId, dIdx, w, isUntick) => {
                        if (isUntick) toggleEx(exId, dIdx, null, true);
                      }}
                      onLogWeight={(exercise, goalData, lastLog) => {
                        setModalState({ open: true, ex: exercise, goalData, lastLog });
                      }}
                    />
                  </React.Fragment>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className={`tab-content ${currentTab === 'history' ? 'active' : ''}`}>
        <HistoryTab doneExercises={doneExercises} weightLogs={weightLogs} />
      </div>

      <div className={`tab-content ${currentTab === 'stats' ? 'active' : ''}`}>
        <StatsTab weightLogs={weightLogs} />
      </div>

      <div className="bottom-nav">
        <button className={`nav-item ${currentTab === 'workout' ? 'active' : ''}`} onClick={() => setCurrentTab('workout')}>
          <Dumbbell className="nav-icon" />
          <span className="nav-label">Workout</span>
        </button>
        <button className={`nav-item ${currentTab === 'history' ? 'active' : ''}`} onClick={() => setCurrentTab('history')}>
          <CalendarDays className="nav-icon" />
          <span className="nav-label">History</span>
        </button>
        <button className={`nav-item ${currentTab === 'stats' ? 'active' : ''}`} onClick={() => setCurrentTab('stats')}>
          <BarChart3 className="nav-icon" />
          <span className="nav-label">Stats</span>
        </button>
      </div>

      <WeightModal 
        open={modalState.open} 
        ex={modalState.ex} 
        goalData={modalState.goalData}
        onSave={handleModalSave}
        onSkip={handleModalSkip}
        onClose={() => setModalState({ open: false, ex: null, goalData: null, lastLog: null })}
      />

      {showWrap && (
        <WeeklyWrap 
          onClose={() => setShowWrap(false)} 
          doneExercises={doneExercises}
          weightLogs={weightLogs}
        />
      )}

      {restTimer.active && (
        <RestTimer initialSeconds={restTimer.seconds} onClose={() => setRestTimer({active: false, seconds: 0})} />
      )}
    </>
  );
}
