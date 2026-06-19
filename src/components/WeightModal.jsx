import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';

export function WeightModal({ open, ex, goalData, onSave, onSkip, onClose }) {
  const [sets, setSets] = useState([]);

  useEffect(() => {
    if (open && goalData) {
      if (goalData.suggestedSets && goalData.suggestedSets.length > 0) {
        setSets(goalData.suggestedSets.map(s => ({ weight: s.weight || '', reps: s.reps || '' })));
      } else {
        setSets([{ weight: '', reps: '' }]);
      }
    }
  }, [open, goalData]);

  if (!open) return null;

  const updateSet = (index, field, value) => {
    const newSets = [...sets];
    newSets[index][field] = value;
    setSets(newSets);
  };

  const addSet = () => {
    const last = sets[sets.length - 1];
    setSets([...sets, { weight: last?.weight || '', reps: last?.reps || '' }]);
  };

  const removeSet = (index) => {
    if (sets.length > 1) {
      setSets(sets.filter((_, i) => i !== index));
    }
  };

  const handleSave = () => {
    const validSets = sets
      .map(s => ({ weight: parseFloat(s.weight), reps: parseInt(s.reps, 10) }))
      .filter(s => !isNaN(s.weight) && !isNaN(s.reps) && s.weight > 0 && s.reps > 0);
    
    if (validSets.length > 0) {
      if (navigator.vibrate) navigator.vibrate(50);
      onSave(validSets);
    } else {
      onSkip();
    }
  };

  return (
    <div className="weight-modal-backdrop" onClick={onClose}>
      <div className="weight-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-ex-name">{ex?.name} · {ex?.sets}</div>
        <div className="modal-title">Log Your Sets</div>
        
        {goalData?.message && (
          <div className="modal-last-hint">
            {goalData.message}
          </div>
        )}

        <div className="modal-sets-container">
          {sets.map((set, i) => (
            <div key={i} className="set-row">
              <div className="set-idx">{i+1}</div>
              <div className="set-input-wrap">
                <input 
                  type="number" 
                  className="set-input" 
                  value={set.weight}
                  onChange={e => updateSet(i, 'weight', e.target.value)}
                  placeholder="0"
                />
                <div className="set-input-label">{goalData?.unit || 'kg'}</div>
              </div>
              <div className="set-input-wrap">
                <input 
                  type="number" 
                  className="set-input" 
                  value={set.reps}
                  onChange={e => updateSet(i, 'reps', e.target.value)}
                  placeholder="0"
                />
                <div className="set-input-label">reps</div>
              </div>
              <div className="set-remove" onClick={() => removeSet(i)}>
                <X size={16} />
              </div>
            </div>
          ))}
          <button className="add-set-btn" onClick={addSet}>
            <Plus size={16} style={{verticalAlign:'middle', marginRight:'6px'}} /> Add Set
          </button>
        </div>
        
        <div className="modal-btns">
          <button className="modal-btn-skip" onClick={onSkip}>Skip</button>
          <button className="modal-btn-save" onClick={handleSave}>Log Sets ✓</button>
        </div>
      </div>
    </div>
  );
}
