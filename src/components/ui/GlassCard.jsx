import React from 'react';

export function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`
        bg-surface/60 backdrop-blur-[16px] 
        border border-white/10 rounded-lg 
        shadow-[0_0_20px_rgba(0,0,0,0.5)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}
