import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { TwinParadoxGraphic } from './TwinParadoxGraphic';
import { BarnPoleParadoxGraphic } from './BarnPoleParadoxGraphic';
import { AndromedaParadox } from './AndromedaParadox';

function AccordionItem({ title, isOpen, onClick, children }) {
  return (
    <div className="border-b border-outline-variant last:border-b-0">
      <button 
        className="w-full flex justify-between items-center py-4 px-2 text-left hover:bg-surface-container-high transition-colors focus:outline-none"
        onClick={onClick}
      >
        <span className="font-sans font-medium text-headline-sm text-primary">{title}</span>
        <span className="text-primary-fixed text-2xl font-mono">{isOpen ? '−' : '+'}</span>
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[1500px] opacity-100 py-4 px-2' : 'max-h-0 opacity-0 px-2'
        }`}
      >
        <div className="text-body-lg text-on-surface flex flex-col gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Paradoxes() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-6 w-full max-w-container-max mx-auto mt-8">
      <div>
        <h2 className="font-sans text-headline-md text-secondary mb-2">Relativity Paradoxes</h2>
        <p className="text-body-md text-on-surface-variant">
          When objects approach the speed of light, our intuition about time and space breaks down. These "paradoxes" are thought experiments that seem contradictory but can be resolved using the rules of Special Relativity.
        </p>
      </div>

      <div className="flex flex-col border border-outline-variant rounded-md overflow-hidden bg-surface-container-low">
        <AccordionItem 
          title="The Twin Paradox" 
          isOpen={openIndex === 0} 
          onClick={() => toggleAccordion(0)}
        >
          <p>
            <strong>The Setup:</strong> Two identical twins, Alice and Bob, are on Earth. Alice stays on Earth while Bob travels in a rocket at 80% the speed of light to a distant star, then returns.
          </p>
          <p>
            <strong>The Paradox:</strong> According to Bob, Alice is moving away from him, so her clock should run slower. According to Alice, Bob is moving, so his clock should run slower. When they meet, who is older?
          </p>
          <p>
            <strong>The Resolution:</strong> The situation is not symmetric. To turn around and come back, Bob must accelerate (decelerate, turn, and speed up again). Acceleration breaks the symmetry of Special Relativity. When they reunite, <strong>Bob is younger than Alice</strong>.
          </p>
          <TwinParadoxGraphic />
          <div className="mt-4 bg-black p-4 rounded-md border border-outline-variant border-l-4 border-l-secondary-fixed">
             <pre className="font-mono text-formula-sm text-secondary-fixed whitespace-pre-wrap">
{`Earth Time (Alice) = 10 years
Rocket Time (Bob)  = 10 × √(1 - 0.8²) 
                   = 10 × 0.6 
                   = 6 years

Result: Bob returns 4 years younger than Alice.`}
             </pre>
          </div>
        </AccordionItem>

        <AccordionItem 
          title="The Barn-Pole Paradox" 
          isOpen={openIndex === 1} 
          onClick={() => toggleAccordion(1)}
        >
          <p>
            <strong>The Setup:</strong> A runner carries a 400-meter pole at incredible speed towards a 200-meter barn. The barn has a front door and a back door.
          </p>
          <p>
            <strong>The Paradox:</strong> 
            <br/>- To the <em>stationary observer</em>, the pole is length-contracted to 200 meters and fits perfectly inside the barn. The doors can close simultaneously to trap it briefly.
            <br/>- To the <em>runner</em>, the barn is length-contracted to 100 meters! The 400-meter pole cannot possibly fit inside a 100-meter barn.
          </p>
          <p>
            <strong>The Resolution:</strong> The concept of <strong>Simultaneity</strong> is relative. Events that happen at the same time for one observer happen at different times for another. 
            To the runner, the front door closes and opens <em>before</em> the back door closes and opens. The pole goes through but is never fully enclosed at one single moment in the runner's frame of reference.
          </p>
          <BarnPoleParadoxGraphic />
        </AccordionItem>

        <AccordionItem 
          title="The Andromeda Paradox" 
          isOpen={openIndex === 2} 
          onClick={() => toggleAccordion(2)}
        >
          <p>
            The <strong>Andromeda Paradox</strong> (also known as the Rietdijk-Putnam paradox) is a mind-bending consequence of the relativity of simultaneity applied to vast distances.
          </p>
          <p>
            Imagine a galaxy 2.5 million light-years away. Because of this massive distance, even the tiniest change in your walking speed on Earth drastically tilts your <strong>Line of Simultaneity</strong> (your slice of "Right Now") across the universe.
          </p>
          <AndromedaParadox />
          <div className="p-4 mt-2 bg-surface-container-high rounded-lg border-l-4 border-l-secondary-fixed text-body-md text-on-surface">
            <strong>The Paradox:</strong> If you are standing still, the Andromeda council is debating whether to attack Earth "right now". If you simply start walking toward Andromeda, your timeline tilts into their future—the fleet has already launched! If you walk away, your timeline tilts into their past—they haven't even met yet! Two people passing each other on the street have a definition of "now" in Andromeda that differs by <em>days or weeks</em>!
          </div>
        </AccordionItem>
      </div>
    </GlassCard>
  );
}
