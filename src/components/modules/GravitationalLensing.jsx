import React, { useEffect, useRef } from 'react';
import { useRelativityState } from '../../hooks/useRelativityState';
import { Slider } from '../ui/Slider';
import { EquationDisplay } from '../ui/EquationDisplay';
import { GlassCard } from '../ui/GlassCard';

export function GravitationalLensing() {
  const { sliderValue: M, handleSliderChange } = useRelativityState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let photons = [];
    let frameCount = 0;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;

      // Fade effect for photon trails
      ctx.fillStyle = 'rgba(19, 19, 19, 0.15)'; // bg color with opacity
      ctx.fillRect(0, 0, width, height);

      const starX = 50;
      const earthX = width - 50;

      // Emit new photons every few frames
      if (frameCount % 10 === 0) {
        // Emit photons in a spread of angles
        const spread = 0.8; // radians
        const numPhotons = 7;
        for (let i = 0; i < numPhotons; i++) {
          const angle = -spread/2 + (spread / (numPhotons - 1)) * i;
          photons.push({
            x: starX,
            y: cy,
            vx: Math.cos(angle) * 4,
            vy: Math.sin(angle) * 4,
            active: true
          });
        }
      }
      frameCount++;

      // Update and draw photons
      ctx.fillStyle = '#ffdfa0'; // amber light
      ctx.shadowBlur = 5;
      ctx.shadowColor = '#ffdfa0';

      photons.forEach(p => {
        if (!p.active) return;

        // Calculate gravity influence
        let dx = cx - p.x;
        let dy = cy - p.y;
        let r2 = dx*dx + dy*dy;
        let r = Math.sqrt(r2);

        // Event horizon (approximate visual scale)
        const rs = Math.max(M * 3, 5);

        if (r < rs) {
          p.active = false; // photon falls into black hole
          return;
        }

        // Deflection logic
        if (M > 0) {
          // Bending strength proportional to M / r^2
          let deflection = (M * 2.5) / (r2);
          
          p.vx += dx * deflection;
          p.vy += dy * deflection;

          // Normalize to maintain constant speed of light 'c'
          let v = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
          p.vx = (p.vx / v) * 4;
          p.vy = (p.vy / v) * 4;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Remove if off screen
        if (p.x > width + 50 || p.y < -50 || p.y > height + 50) {
          p.active = false;
        }

        // Draw photon
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Cleanup inactive photons
      photons = photons.filter(p => p.active);

      ctx.shadowBlur = 0;

      // Draw Distant Star (Light Source)
      ctx.fillStyle = '#ffdfa0';
      ctx.beginPath();
      ctx.arc(starX, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#131313';
      ctx.font = '10px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText('STAR', starX, cy - 15);

      // Draw Earth (Observer)
      ctx.fillStyle = '#00fbfb';
      ctx.beginPath();
      ctx.arc(earthX, cy, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#131313';
      ctx.fillText('EARTH', earthX, cy - 20);

      // Draw Black Hole
      ctx.fillStyle = '#000000';
      ctx.shadowColor = '#ffabf3';
      ctx.shadowBlur = M > 0 ? M * 4 + 10 : 0;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(M * 3, 5), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = M > 0 ? '#ffabf3' : '#ffffff40';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [M]);

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-8 w-full max-w-container-max mx-auto mt-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h2 className="font-sans text-headline-sm text-secondary mb-2">Gravitational Lensing</h2>
            <p className="text-body-md text-on-surface-variant">
              A top-down view of light traveling from a distant star to Earth. As the mass of the black hole increases, its gravity warps the surrounding space, bending the paths of the light rays (photons) like a giant magnifying glass.
            </p>
          </div>
          
          <Slider 
            label="Black Hole Mass (M)" 
            value={M} 
            min={0} 
            max={10} 
            step={0.1} 
            onChange={handleSliderChange} 
            unit="M☉"
            accentColor="secondary"
          />

          <EquationDisplay 
            equation="Δθ = 4GM / (rc²)" 
            parsedValues={[
              `Mass = ${M.toFixed(1)} Solar Masses`,
              `Light is bent towards the observer.`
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
