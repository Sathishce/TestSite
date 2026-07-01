import React, { useEffect, useRef } from 'react';
import { useRelativityState } from '../../hooks/useRelativityState';
import { Slider } from '../ui/Slider';
import { EquationDisplay } from '../ui/EquationDisplay';
import { GlassCard } from '../ui/GlassCard';

export function SpacetimeWorldLines() {
  const { sliderValue: v, handleSliderChange } = useRelativityState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Origin at bottom center
    const cx = width / 2;
    const cy = height - 20;

    ctx.clearRect(0, 0, width, height);

    const primary = '#00fbfb'; // cyan
    const tertiary = '#ffdfa0'; // amber

    // Draw Axes
    ctx.strokeStyle = '#ffffff40';
    ctx.lineWidth = 1;
    ctx.beginPath();
    // X-axis (Space)
    ctx.moveTo(20, cy);
    ctx.lineTo(width - 20, cy);
    // Y-axis (Time)
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, 20);
    ctx.stroke();
    
    // Labels
    ctx.fillStyle = '#ffffff80';
    ctx.font = '12px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.fillText('Space (x)', width - 40, cy + 15);
    ctx.fillText('Time (ct)', cx - 30, 20);

    // Light Cone (45 degrees)
    // x = ct or x = -ct
    ctx.strokeStyle = tertiary;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    // Right boundary
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (cy - 20), 20);
    // Left boundary
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - (cy - 20), 20);
    ctx.stroke();
    ctx.setLineDash([]); // reset

    ctx.fillStyle = tertiary;
    ctx.fillText('Light Cone (v=c)', cx + (cy - 20) + 10, 20);

    // Earth World Line (Stationary, vertical)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, 20);
    ctx.stroke();

    // Astronaut World Line (Moving at velocity v)
    // x = v * t (since ct is y-axis, x = v/c * ct = v * y)
    ctx.strokeStyle = primary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const astronautX = cx + v * (cy - 20); // v is a fraction of c (0 to 0.99)
    ctx.lineTo(astronautX, 20);
    ctx.stroke();
    
    // Glow effect
    ctx.shadowBlur = 10;
    ctx.shadowColor = primary;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Astronaut Label
    ctx.fillStyle = primary;
    ctx.fillText(`Rocket (v=${v.toFixed(2)}c)`, astronautX + 30, 20);

  }, [v]);

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-8 w-full max-w-container-max mx-auto mt-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h2 className="font-sans text-headline-sm text-primary mb-2">Spacetime World Lines</h2>
            <p className="text-body-md text-on-surface-variant">
              In a Minkowski diagram, an object's path through space and time is called its "world line". Light always travels at a 45-degree angle (the light cone). No object with mass can have a world line that tilts past 45 degrees, as that would require exceeding the speed of light.
            </p>
          </div>
          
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
            equation="x = v · t" 
            parsedValues={[
              `Slope = 1 / (v/c)`,
              `v = ${(v * 100).toFixed(0)}% of light speed`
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
