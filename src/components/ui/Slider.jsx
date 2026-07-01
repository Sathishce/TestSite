import React from 'react';

export function Slider({ label, value, min, max, step, onChange, unit, accentColor = 'primary-fixed' }) {
  // accentColor maps to tailwind color variables
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between items-center text-on-surface">
        <span className="font-mono text-label-caps tracking-widest">{label}</span>
        <span className="font-mono text-formula-sm text-tertiary-fixed">
          {value.toFixed(2)} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className={`w-full h-1 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-${accentColor}`}
        style={{
          boxShadow: `0 0 10px var(--color-${accentColor})`
        }}
      />
    </div>
  );
}
