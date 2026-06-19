import { PROGRESSION } from './data';

// Helper to parse strings like "3 × 8–12" or "4 × 6–8"
function parseSetRepStr(str) {
  try {
    const parts = str.split('×');
    if (parts.length < 2) return { sets: 3, min: 8, max: 12 };
    const sets = parseInt(parts[0].trim());
    const repsPart = parts[1].trim();
    if (repsPart.includes('–')) {
      const rp = repsPart.split('–');
      return { sets, min: parseInt(rp[0]), max: parseInt(rp[1]) };
    }
    if (repsPart.includes('-')) {
      const rp = repsPart.split('-');
      return { sets, min: parseInt(rp[0]), max: parseInt(rp[1]) };
    }
    if (repsPart.toUpperCase().includes('AMRAP')) {
      return { sets, min: 8, max: 20, amrap: true };
    }
    const reps = parseInt(repsPart);
    return { sets, min: reps, max: reps };
  } catch (e) {
    return { sets: 3, min: 8, max: 12 };
  }
}

export function calcTodayGoal(exId, exSetsStr, weightLogs) {
  const prog = PROGRESSION[exId];
  if (!prog || prog.type === 'core_bw') return null;

  const target = parseSetRepStr(exSetsStr);

  const history = weightLogs || [];
  if (history.length === 0) {
    return {
      lastData: null,
      suggestedSets: Array.from({length: target.sets}, () => ({ weight: '', reps: '' })),
      unit: prog.unit,
      targetSets: target.sets,
      targetMin: target.min,
      targetMax: target.max,
      message: 'Establish a baseline'
    };
  }

  const lastLog = history[history.length - 1];
  const lastSets = lastLog.sets_data || []; // e.g. [{weight: 50, reps: 12}, ...]
  
  if (lastSets.length === 0 && lastLog.w) {
    // Fallback for legacy data without sets_data
    return {
      lastData: { weight: lastLog.w, sets: [] },
      suggestedSets: Array.from({length: target.sets}, () => ({ weight: lastLog.w, reps: target.min })),
      unit: prog.unit,
      targetSets: target.sets,
      targetMin: target.min,
      targetMax: target.max,
      message: 'Legacy log found. Stay at same weight.'
    };
  }

  // Double Progression logic
  // Did they complete all sets?
  const completedAllSets = lastSets.length >= target.sets;
  
  // What was the top working weight?
  const maxWeight = Math.max(...lastSets.map(s => s.weight || 0));
  
  // Did they hit the max reps on all target sets using the maxWeight?
  let setsHittingMaxReps = 0;
  let setsFailingMinReps = 0;
  let setsInThreshold = 0;

  lastSets.forEach(set => {
    if (set.weight === maxWeight) {
      if (set.reps >= target.max) setsHittingMaxReps++;
      else if (set.reps < target.min) setsFailingMinReps++;
      else setsInThreshold++;
    }
  });

  const daysSinceLast = (Date.now() - new Date(lastLog.d).getTime()) / (1000 * 60 * 60 * 24);
  
  let suggestion = [...lastSets]; // default to same as last time
  let message = '';
  let shouldProgress = false;
  let deload = false;

  // Rule 1: Skip days > 14 -> Deload 10%
  if (daysSinceLast > 14) {
    message = 'Been a while! Dropping weight 10% to ease back in.';
    deload = true;
    suggestion = suggestion.map(s => ({
      weight: Math.round((s.weight * 0.9) / 2.5) * 2.5,
      reps: target.min
    }));
  } 
  // Rule 2: Hit max reps on all sets at max weight
  else if (completedAllSets && setsHittingMaxReps >= target.sets) {
    message = 'You maxed out the reps! Time to increase weight.';
    shouldProgress = true;
    suggestion = suggestion.map(s => ({
      weight: s.weight + (prog.increment || 2.5),
      reps: target.min
    }));
  } 
  // Rule 3: Failed min reps
  else if (setsFailingMinReps > 0) {
    message = 'Keep the weight the same and try to hit more reps.';
    suggestion = suggestion.map(s => ({
      weight: s.weight,
      reps: s.reps // try to beat last time's reps
    }));
  } 
  // Rule 4: Normal double progression (in threshold)
  else {
    message = 'Try to add 1-2 reps to your sets today!';
    suggestion = suggestion.map(s => ({
      weight: s.weight,
      reps: Math.min(target.max, s.reps + 1)
    }));
  }

  // Ensure suggestion matches target sets length
  if (suggestion.length < target.sets) {
    const lastValid = suggestion[suggestion.length-1] || {weight: 0, reps: target.min};
    while(suggestion.length < target.sets) {
      suggestion.push({...lastValid});
    }
  } else if (suggestion.length > target.sets) {
    suggestion = suggestion.slice(0, target.sets);
  }

  return {
    lastData: lastSets,
    suggestedSets: suggestion,
    unit: prog.unit,
    targetSets: target.sets,
    targetMin: target.min,
    targetMax: target.max,
    message,
    shouldProgress,
    deload
  };
}
