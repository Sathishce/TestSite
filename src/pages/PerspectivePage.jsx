import React from 'react';
import { TimeDilationPerspective } from '../components/modules/TimeDilationPerspective';

export function PerspectivePage() {
  return (
    <div className="flex flex-col gap-16 py-12 px-4 sm:px-8 min-h-[calc(100vh-64px)]">
      <header className="max-w-container-max mx-auto text-center">
        <h1 className="font-sans text-display-lg-mobile md:text-display-lg text-primary mb-4 drop-shadow-[0_0_15px_rgba(0,251,251,0.5)]">
          Time Dilation is a Perspective
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Instead of thinking about clocks ticking slower, think about paths through spacetime.
        </p>
      </header>
      
      <section id="perspective">
        <TimeDilationPerspective />
      </section>
    </div>
  );
}
