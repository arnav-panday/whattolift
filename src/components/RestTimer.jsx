import React, { useState, useEffect } from 'react';
import { Timer, X } from 'lucide-react';

export function RestTimer({ initialSeconds, onClose }) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  
  useEffect(() => {
    setTimeLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (navigator.vibrate) navigator.vibrate([100, 100, 100]);
      return;
    }
    
    const t = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const display = `${mins}:${secs.toString().padStart(2, '0')}`;
  
  const isFinished = timeLeft <= 0;

  return (
    <div className={`rest-timer-fab ${isFinished ? 'finished' : ''}`} onClick={isFinished ? onClose : undefined}>
      {isFinished ? (
        <>
          <span style={{fontWeight:600}}>Rest over!</span> Let's go
          <X size={16} onClick={(e) => { e.stopPropagation(); onClose(); }} />
        </>
      ) : (
        <>
          <Timer size={18} />
          <span style={{fontWeight:500}}>{display}</span>
          <X size={16} style={{color:'var(--text-muted)', marginLeft:'4px'}} onClick={(e) => { e.stopPropagation(); onClose(); }} />
        </>
      )}
    </div>
  );
}
