import React from 'react';
import { TimeDilation } from '../components/modules/TimeDilation';
import { LengthContraction } from '../components/modules/LengthContraction';
import { GravitationalLensing } from '../components/modules/GravitationalLensing';
import { SpacetimeWorldLines } from '../components/modules/SpacetimeWorldLines';

export function Home() {
  return (
    <div className="flex flex-col gap-16 py-12 px-4 sm:px-8">
      <header className="max-w-container-max mx-auto text-center">
        <h1 className="font-sans text-display-lg-mobile md:text-display-lg text-primary mb-4 drop-shadow-[0_0_15px_rgba(0,251,251,0.5)]">
          Interactive Relativity
        </h1>
        <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Adjust the parameters to see the universe through the eyes of an Earth Observer and a fast-moving Astronaut.
        </p>
      </header>

      <div className="flex flex-col gap-16">
        <section id="special-relativity">
          <div className="max-w-container-max mx-auto mb-6">
            <span className="bg-primary-fixed text-on-primary-fixed font-mono text-label-caps px-3 py-1 rounded-full uppercase">
              Special Relativity
            </span>
          </div>
          <TimeDilation />
          <LengthContraction />
          <SpacetimeWorldLines />
        </section>

        <section id="general-relativity">
          <div className="max-w-container-max mx-auto mb-6 mt-8">
            <span className="bg-secondary-fixed text-on-secondary-fixed font-mono text-label-caps px-3 py-1 rounded-full uppercase">
              General Relativity
            </span>
          </div>
          <GravitationalLensing />
        </section>
      </div>
    </div>
  );
}
