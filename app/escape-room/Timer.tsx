'use client';
import { useEffect, useState } from 'react';

type Props = {
  seconds?: number;
  onFinish?: () => void;
  /** called each second with remaining seconds */
  onTick?: (remaining: number) => void;
};

export default function Timer({ seconds = 180, onFinish, onTick }: Props) {
  const [timeLeft, setTimeLeft] = useState<number>(seconds);

  useEffect(() => {
    // reset to new start value whenever `seconds` changes
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onFinish?.();
      return;
    }
    const id = setTimeout(() => {
      const next = timeLeft - 1;
      setTimeLeft(next);
      onTick?.(next);
    }, 1000);
    return () => clearTimeout(id);
  }, [timeLeft, onFinish, onTick]);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  return (
    <div aria-label="timer" style={{ fontSize: '2rem', margin: '1rem', color: 'red' }}>
      {mm}:{ss}
    </div>
  );
}
