'use client';

import { useEffect, useState } from 'react';

const COMMANDS = [
  'Initializing IoT protocols...',
  'Connecting to RES Lab server...',
  'System Ready',
];

export default function TerminalSimulator() {
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState('');
  const [cmdIndex, setCmdIndex] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), 700);
    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!started || cmdIndex >= COMMANDS.length) return;

    const target = COMMANDS[cmdIndex];
    if (currentText.length < target.length) {
      const charTimer = setTimeout(() => {
        setCurrentText(target.slice(0, currentText.length + 1));
      }, 40);
      return () => clearTimeout(charTimer);
    }

    const nextTimer = setTimeout(() => {
      setCompletedLines((prev) => [...prev, target]);
      setCurrentText('');
      setCmdIndex((prev) => prev + 1);
    }, 450);

    return () => clearTimeout(nextTimer);
  }, [started, cmdIndex, currentText]);

  return (
    <div className="w-full max-w-xl rounded-xl overflow-hidden border border-brand-primary-alt/15 bg-brand-accent-alt shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e273e] border-b border-brand-primary-alt/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="font-mono text-[11px] text-brand-primary-alt/60">
          faris@res-lab: ~
        </span>
      </div>

      <div className="p-4 font-mono text-xs sm:text-sm space-y-1.5 min-h-[112px] text-brand-primary-alt">
        {completedLines.map((line, i) => (
          <div key={i} className="leading-relaxed">
            <span className="text-brand-accent font-semibold">root@faris:~# </span>
            <span className="text-brand-sekunder/90">{line}</span>
          </div>
        ))}

        {cmdIndex < COMMANDS.length ? (
          <div className="leading-relaxed">
            <span className="text-brand-accent font-semibold">root@faris:~# </span>
            <span className="text-brand-sekunder/90">{currentText}</span>
            <span className="terminal-cursor" />
          </div>
        ) : (
          <div className="leading-relaxed">
            <span className="text-brand-accent font-semibold">root@faris:~# </span>
            <span className="terminal-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
