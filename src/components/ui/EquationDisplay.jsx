import React from 'react';

export function EquationDisplay({ equation, parsedValues = [] }) {
  return (
    <div className="bg-surface-container-lowest p-4 rounded-md border-l-2 border-tertiary-fixed font-mono text-formula-lg text-tertiary-fixed overflow-x-auto whitespace-nowrap shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
      <div className="flex flex-col gap-2">
        <div>{equation}</div>
        {parsedValues.length > 0 && (
          <div className="text-formula-sm text-on-surface-variant">
            {parsedValues.map((val, idx) => (
              <div key={idx}>{val}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
