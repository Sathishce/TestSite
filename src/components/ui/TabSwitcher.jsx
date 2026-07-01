import React from 'react';
import { PERSONAS } from '../../hooks/useRelativityState';

export function TabSwitcher({ activePersona, onPersonaChange }) {
  const personas = Object.values(PERSONAS);

  return (
    <div className="flex bg-surface-container-low p-1 rounded-lg border border-white/5">
      {personas.map((persona) => {
        const isActive = activePersona === persona;
        return (
          <button
            key={persona}
            onClick={() => onPersonaChange(persona)}
            className={`
              flex-1 py-2 px-4 rounded-md font-mono text-label-caps transition-all duration-300
              ${isActive 
                ? 'bg-surface-tint/10 text-primary-fixed border border-primary-fixed shadow-[0_0_10px_rgba(0,251,251,0.2)]' 
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }
            `}
          >
            {persona}
          </button>
        );
      })}
    </div>
  );
}
