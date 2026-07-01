import React from 'react';
import { NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="w-full bg-surface-container/80 backdrop-blur-md border-b border-outline-variant sticky top-0 z-50">
      <div className="max-w-container-max mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Simple Physics Logo */}
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-on-primary-fixed shadow-[0_0_10px_rgba(0,251,251,0.5)]">
            SP
          </div>
          <span className="font-sans font-bold text-xl text-primary tracking-wide">
            Simple Physics
          </span>
        </div>
        
        <div className="flex gap-4">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `font-mono text-label-caps px-4 py-2 rounded-md transition-colors ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/30' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }`
            }
          >
            Interactive Models
          </NavLink>
          <NavLink 
            to="/paradoxes" 
            className={({ isActive }) => 
              `font-mono text-label-caps px-4 py-2 rounded-md transition-colors ${
                isActive 
                  ? 'bg-secondary/10 text-secondary border border-secondary/30' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }`
            }
          >
            Paradoxes
          </NavLink>
          <NavLink 
            to="/perspective" 
            className={({ isActive }) => 
              `font-mono text-label-caps px-4 py-2 rounded-md transition-colors ${
                isActive 
                  ? 'bg-tertiary-fixed/10 text-tertiary-fixed border border-tertiary-fixed/30' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }`
            }
          >
            Perspective
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
