import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted.toUpperCase()} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-white/8 bg-[#090B10]/80 pb-20 pt-8 sm:py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-semibold text-[var(--accent)]">
            {PORTFOLIO_DATA.personal.displayName}
          </div>
          <div className="mt-0.5 text-xs text-slate-400">
            {PORTFOLIO_DATA.personal.role} • {PORTFOLIO_DATA.personal.location}
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-300 sm:pr-14">
          <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{istTime}</span>
        </div>
      </div>
    </footer>
  );
}
