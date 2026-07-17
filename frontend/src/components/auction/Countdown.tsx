'use client';

import { useEffect, useState } from 'react';

const pad = (value: number) => String(value).padStart(2, '0');

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) return `${days}d ${pad(hours)}h ${pad(minutes)}m`;
  return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

type CountdownProps = {
  targetIso: string;
  expiredLabel?: string;
};

/** Ticking time-remaining display. Renders a dash until mounted to avoid hydration drift. */
export function Countdown({ targetIso, expiredLabel = 'Closed' }: CountdownProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (now === null) {
    return <span className="tabular-nums">—</span>;
  }

  const remaining = new Date(targetIso).getTime() - now;
  if (remaining <= 0) {
    return <span>{expiredLabel}</span>;
  }

  return <span className="tabular-nums">{formatRemaining(remaining)}</span>;
}
