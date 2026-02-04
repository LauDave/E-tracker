import React from 'react';
import { useGazeTarget } from './GazeProvider';

interface GazeKeyboardProps {
  onKey: (value: string) => void;
  dwellTimeMs?: number;
}

// 9 buttons with letter groups (T9-style)
// You can adjust the exact groupings if you prefer a different mapping.
const keyGroups: string[][] = [
  ['ABC', 'DEF', 'GHI'],
  ['JKL', 'MNO', 'PQR'],
  ['STU', 'VWX', 'YZ_'],
];

const GazeKeyboard: React.FC<GazeKeyboardProps> = ({ onKey, dwellTimeMs = 900 }) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2 px-1">
        <p className="text-slate-100 text-xs font-semibold uppercase tracking-[0.15em] opacity-80">
          Gaze Keyboard
        </p>
        <p className="text-primary text-[10px] font-semibold opacity-90">
          Look &amp; Hold to Select
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {keyGroups.flat().map((group) => (
          <GazeKey
            key={group}
            label={group}
            dwellTimeMs={dwellTimeMs}
            onSelect={() => onKey(group)}
          />
        ))}
      </div>
    </div>
  );
};

interface GazeKeyProps {
  label: string;
  onSelect: () => void;
  dwellTimeMs: number;
}

const GazeKey: React.FC<GazeKeyProps> = ({ label, onSelect, dwellTimeMs }) => {
  const { ref, isGazed } = useGazeTarget<HTMLButtonElement>({
    dwellTimeMs,
    onDwell: onSelect,
  });

  return (
    <button
      ref={ref}
      onClick={onSelect}
      className={`aspect-square rounded-2xl flex items-center justify-center text-lg font-bold transition-all border 
        ${isGazed 
          ? 'bg-primary text-white border-primary shadow-lg shadow-primary/40 scale-[1.03]' 
          : 'bg-slate-900/40 text-slate-100 border-white/10 hover:bg-slate-800/80'
        }`}
    >
      <span className="text-2xl leading-none">{label}</span>
    </button>
  );
};

export default GazeKeyboard;

