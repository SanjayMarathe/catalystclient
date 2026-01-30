import { useState, useEffect } from 'react';
import { Clock, AlertCircle } from 'lucide-react';

const Timer = ({ duration = 600, onComplete, label = "Time remaining" }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    if (timeLeft <= 60) {
      setIsWarning(true);
    }

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (timeLeft / duration) * 100;

  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-lg border ${
      isWarning
        ? 'bg-red-500/10 border-red-500/30'
        : 'bg-slate-800/50 border-slate-700/50'
    }`}>
      {isWarning ? (
        <AlertCircle className="w-4 h-4 text-red-400 animate-pulse" />
      ) : (
        <Clock className="w-4 h-4 text-slate-400" />
      )}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className={`text-xs ${isWarning ? 'text-red-400' : 'text-slate-400'}`}>
            {label}
          </span>
          <span className={`font-mono font-bold ${
            isWarning ? 'text-red-400' : 'text-white'
          }`}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>
        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 rounded-full ${
              isWarning ? 'bg-red-500' : 'bg-primary-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Timer;
