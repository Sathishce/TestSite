import React, { useEffect, useRef } from 'react';
import { useRelativityState, PERSONAS } from '../../hooks/useRelativityState';
import { Slider } from '../ui/Slider';
import { TabSwitcher } from '../ui/TabSwitcher';
import { EquationDisplay } from '../ui/EquationDisplay';
import { GlassCard } from '../ui/GlassCard';

export function LengthContraction() {
  const { sliderValue: v, handleSliderChange, persona, handlePersonaChange } = useRelativityState(0);
  const canvasRef = useRef(null);

  const gamma = 1 / Math.sqrt(1 - v * v);
  const L0 = 200; // Proper length of the rocket
  const L = L0 / gamma; // Contracted length

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let t = 0;

    const draw = () => {
      t += 1;
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const primary = '#00fbfb'; // cyan
      const secondary = '#ffabf3'; // magenta

      const rocketVelocity = v * 5; // animation speed multiplier

      ctx.save();
      if (persona === PERSONAS.EARTH) {
        // Earth Observer: Rocket shrinks, grid is normal.
        const gridSpacing = 50;
        
        // Draw Grid
        ctx.strokeStyle = '#ffffff60'; // Increased opacity
        ctx.lineWidth = 2; // Made line thicker
        for (let x = 0; x < width; x += gridSpacing) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += gridSpacing) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Draw Rocket
        const rocketX = (t * rocketVelocity) % (width + L) - L;
        
        ctx.fillStyle = primary;
        ctx.shadowBlur = 10;
        ctx.shadowColor = primary;
        
        // Draw a simple capsule for rocket
        ctx.beginPath();
        ctx.roundRect(rocketX, height / 2 - 20, L, 40, 20);
        ctx.fill();

        // Draw label
        ctx.fillStyle = '#131313';
        ctx.shadowBlur = 0;
        ctx.font = '14px "JetBrains Mono"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`L = ${L.toFixed(0)}`, rocketX + L / 2, height / 2);

      } else {
        // Astronaut Frame: Rocket is normal, grid shrinks and moves backwards.
        const gridSpacing = 50 / gamma;
        
        // Grid moves backwards
        const gridOffset = -(t * rocketVelocity) % gridSpacing;

        // Draw Grid
        ctx.strokeStyle = '#ffffff60'; // Increased opacity
        ctx.lineWidth = 2; // Made line thicker
        for (let x = gridOffset; x < width; x += gridSpacing) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += 50) { // Y grid doesn't contract
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Draw Rocket (Stationary, center)
        const rocketX = width / 2 - L0 / 2;
        
        ctx.fillStyle = primary;
        ctx.shadowBlur = 10;
        ctx.shadowColor = primary;
        
        ctx.beginPath();
        ctx.roundRect(rocketX, height / 2 - 20, L0, 40, 20);
        ctx.fill();

        // Draw label
        ctx.fillStyle = '#131313';
        ctx.shadowBlur = 0;
        ctx.font = '14px "JetBrains Mono"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`L₀ = ${L0.toFixed(0)}`, rocketX + L0 / 2, height / 2);
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [v, persona, L, L0, gamma]);

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-8 w-full max-w-container-max mx-auto mt-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h2 className="font-sans text-headline-sm text-primary mb-2">Length Contraction</h2>
            <p className="text-body-md text-on-surface-variant">
              Moving objects shrink in the direction of motion. For the Earth observer, the fast-moving rocket compresses horizontally. For the astronaut inside, the rocket remains its proper length (L₀), while the external universe (the grid) shrinks and rushes past them.
            </p>
          </div>
          
          <TabSwitcher activePersona={persona} onPersonaChange={handlePersonaChange} />
          
          <Slider 
            label="Velocity (v)" 
            value={v} 
            min={0} 
            max={0.99} 
            step={0.01} 
            onChange={handleSliderChange} 
            unit="c"
            accentColor="primary-fixed"
          />

          <EquationDisplay 
            equation="L = L₀ / γ = L₀ × √(1 - v²/c²)" 
            parsedValues={[
              `v = ${(v * 100).toFixed(0)}% c`,
              `γ = ${gamma.toFixed(3)}`,
              `Contracted L = ${L.toFixed(1)}px (L₀ = ${L0}px)`
            ]}
          />
        </div>
        
        <div className="flex-1 bg-black rounded-lg border border-outline-variant overflow-hidden relative min-h-[300px]">
          <canvas 
            ref={canvasRef} 
            width={600} 
            height={300} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </GlassCard>
  );
}
