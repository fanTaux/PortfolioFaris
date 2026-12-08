'use client';

import dynamic from 'next/dynamic';
import type { LanyardProps } from './Lanyard';

const Lanyard = dynamic(() => import('./Lanyard'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[480px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-brand-primary-alt/70">
        <div className="w-10 h-10 rounded-full border-2 border-brand-accent border-t-transparent animate-spin" />
        <span className="font-mono text-xs tracking-wider uppercase">
          Initializing 3D Pass...
        </span>
      </div>
    </div>
  ),
});

export default function LanyardClient(props: LanyardProps) {
  return <Lanyard {...props} />;
}
