import React from 'react';
import { Paradoxes } from '../components/modules/Paradoxes';

export function ParadoxesPage() {
  return (
    <div className="flex flex-col gap-16 py-12 px-4 sm:px-8 min-h-[calc(100vh-64px)]">
      <header className="max-w-container-max mx-auto text-center">
        <h1 className="font-sans text-display-lg-mobile md:text-display-lg text-secondary mb-4 drop-shadow-[0_0_15px_rgba(254,0,254,0.5)]">
          Mind-Bending Paradoxes
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Explore thought experiments that challenge our everyday intuition about how space and time operate.
        </p>
      </header>
      
      <section id="paradoxes" className="w-full">
        <Paradoxes />
      </section>
    </div>
  );
}
