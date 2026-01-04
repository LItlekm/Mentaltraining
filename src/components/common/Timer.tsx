import { useEffect, useState, useRef } from 'react';
import { formatTime } from '../../utils';

interface TimerProps {
  isRunning: boolean;
  startTime: number | null;
  onTimeUpdate?: (time: number) => void;
  className?: string;
}

export function Timer({ isRunning, startTime, onTimeUpdate, className = '' }: TimerProps) {
  const [displayTime, setDisplayTime] = useState(0);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (isRunning && startTime !== null) {
      const updateTimer = () => {
        const currentTime = performance.now() - startTime;
        setDisplayTime(currentTime);
        onTimeUpdate?.(currentTime);
        animationRef.current = requestAnimationFrame(updateTimer);
      };

      animationRef.current = requestAnimationFrame(updateTimer);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [isRunning, startTime, onTimeUpdate]);

  // 重置时清零
  useEffect(() => {
    if (!isRunning && startTime === null) {
      setDisplayTime(0);
    }
  }, [isRunning, startTime]);

  return (
    <div className={`font-mono text-3xl font-bold text-slate-800 ${className}`}>
      {formatTime(displayTime)}
    </div>
  );
}
