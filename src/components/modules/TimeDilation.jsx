import React, { useEffect, useRef } from 'react';
import { useRelativityState, PERSONAS } from '../../hooks/useRelativityState';
import { Slider } from '../ui/Slider';
import { TabSwitcher } from '../ui/TabSwitcher';
import { EquationDisplay } from '../ui/EquationDisplay';
import { GlassCard } from '../ui/GlassCard';

export function TimeDilation() {
  const { sliderValue: v, handleSliderChange, persona, handlePersonaChange } = useRelativityState(0);
  const canvasRef = useRef(null);

  // Lorentz factor
  const gamma = 1 / Math.sqrt(1 - v * v);
  const v_c = (v * 100).toFixed(0) + '% c';

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    let earthTime = 0;
    let rocketTime = 0;

    const draw = () => {
      // Calculate speeds
      const earthSpeed = 2; // ticks per frame
      const rocketSpeed = earthSpeed / gamma; // slower!

      earthTime += earthSpeed;
      rocketTime += rocketSpeed;

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const primary = '#00fbfb'; // cyan
      const tertiary = '#ffdfa0'; // amber

      // --- Left Side: Spacetime Vector (Speed Budget) ---
      const cx = width / 3;
      const cy = height - 40;
      const radius = height - 100;

      // Draw Axes
      ctx.strokeStyle = '#ffffff40';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + radius + 40, cy); // Space axis
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - radius - 40); // Time axis
      ctx.stroke();

      // Axis Labels
      ctx.fillStyle = '#ffffff80';
      ctx.font = '12px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText('Speed through Space (v)', cx + radius / 2, cy + 20);
      
      ctx.save();
      ctx.translate(cx - 20, cy - radius / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Speed through Time', 0, 0);
      ctx.restore();

      // Draw Quarter Circle (Speed of Light limit)
      ctx.strokeStyle = '#ffffff20';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, -Math.PI / 2, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      // Calculate rocket vector
      // v ranges from 0 to 0.99.
      const angle = Math.asin(v); // sin(angle) = v/c
      const vecX = cx + Math.sin(angle) * radius; // space component
      const vecY = cy - Math.cos(angle) * radius; // time component (1/gamma)

      // Draw Earth Vector (Straight up)
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - radius);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText('Earth', cx, cy - radius - 10);

      // Draw Rocket Vector
      ctx.strokeStyle = primary;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(vecX, vecY);
      ctx.stroke();
      
      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(vecX, vecY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 10;
      ctx.shadowColor = primary;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillText('Rocket', vecX + 10, vecY - 10);

      // Draw dashed lines to axes for Rocket
      ctx.strokeStyle = primary + '60';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(vecX, vecY);
      ctx.lineTo(vecX, cy);
      ctx.moveTo(vecX, vecY);
      ctx.lineTo(cx, vecY);
      ctx.stroke();
      ctx.setLineDash([]);

      // --- Right Side: Clocks ---
      const clockCx = width * 0.8;
      const earthClockY = height / 4 + 10;
      const rocketClockY = (height / 4) * 3 - 10;
      const clockRadius = 35;

      const drawClock = (x, y, time, label, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, clockRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Tick marks
        for(let i=0; i<12; i++) {
          const tickAngle = i * (Math.PI / 6);
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(tickAngle) * (clockRadius - 5), y + Math.sin(tickAngle) * (clockRadius - 5));
          ctx.lineTo(x + Math.cos(tickAngle) * clockRadius, y + Math.sin(tickAngle) * clockRadius);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.font = '14px "Inter"';
        ctx.fillText(label, x, y - clockRadius - 15);

        // Draw clock hand
        const angle = (time % 360) * (Math.PI / 180) - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * (clockRadius - 10), y + Math.sin(angle) * (clockRadius - 10));
        ctx.lineWidth = 2;
        ctx.stroke();
      };

      drawClock(clockCx, earthClockY, earthTime, "Earth Clock", "#ffffff");
      drawClock(clockCx, rocketClockY, rocketTime, "Rocket Clock", primary);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [v, persona]);

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-8 w-full max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h2 className="font-sans text-headline-sm text-primary mb-2">Time Dilation</h2>
            <p className="text-body-md text-on-surface-variant">
              Imagine you have a fixed "budget" for your total speed through spacetime (represented by the circular arc). If you stand completely still, all your speed is used to travel through <strong>Time</strong>. But if you start moving through <strong>Space</strong> (like a fast rocket), some of that speed is diverted horizontally. The more speed you spend on Space, the less you have for Time. Therefore, you age slower!
            </p>
          </div>
          
          <TabSwitcher activePersona={persona} onPersonaChange={handlePersonaChange} />
          
          <Slider 
            label="Rocket Velocity (v)" 
            value={v} 
            min={0} 
            max={0.99} 
            step={0.01} 
            onChange={handleSliderChange} 
            unit="c"
            accentColor="primary-fixed"
          />

          <EquationDisplay 
            equation="Speed through Time = 1 / γ" 
            parsedValues={[
              `v = ${v_c} (Space Speed)`,
              `γ (Lorentz Factor) = ${gamma.toFixed(3)}`,
              `Rocket Time Speed = ${(100 / gamma).toFixed(0)}% of Normal`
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
