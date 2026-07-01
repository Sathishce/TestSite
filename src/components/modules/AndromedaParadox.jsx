import React, { useEffect, useRef, useState } from 'react';
import { GlassCard } from '../ui/GlassCard';

export function AndromedaParadox() {
  const canvasRef = useRef(null);
  const [observer, setObserver] = useState('standing'); // 'standing' | 'toward' | 'away'

  // Use a ref to smoothly interpolate the target Y coordinate of Andromeda's "Now"
  const animState = useRef({
    currentY: 200,
    pulseProgress: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const draw = () => {
      // Determine target Y based on observer
      let targetY = 200;
      if (observer === 'toward') targetY = 100;
      if (observer === 'away') targetY = 300;

      // Smooth interpolation for the line of simultaneity
      animState.current.currentY += (targetY - animState.current.currentY) * 0.05;
      
      // Pulse animation
      animState.current.pulseProgress += 0.015;
      if (animState.current.pulseProgress > 1) {
        animState.current.pulseProgress = 0;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Coordinates
      const earthX = 150;
      const earthY = 200;
      const androX = w - 350; // Shifted left to make room for text
      const androY = 200;

      // Draw Earth Surface
      ctx.fillStyle = '#002244';
      ctx.beginPath();
      ctx.arc(earthX, earthY + 150, 150, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0055ff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw Andromeda Galaxy (Abstract Spiral)
      ctx.save();
      ctx.translate(androX, androY);
      ctx.rotate(animState.current.pulseProgress * Math.PI * 2 * 0.1); // Slow rotation
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(255, 171, 243, ${0.3 + i*0.2})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 40 - i*5, 15 - i*2, (i * Math.PI) / 3, 0, 2 * Math.PI);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw Andromeda's Timeline
      ctx.strokeStyle = '#ffffff40';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(androX, 50);
      ctx.lineTo(androX, 350);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Timeline Events
      const drawEvent = (y, text, activeY) => {
        const isActive = Math.abs(activeY - y) < 20;
        
        ctx.fillStyle = isActive ? '#00fbfb' : '#ffffff80';
        ctx.beginPath();
        ctx.arc(androX, y, isActive ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = isActive ? '#ffffff' : '#ffffff80';
        ctx.font = isActive ? 'bold 14px Inter' : '12px Inter';
        ctx.textAlign = 'left';
        ctx.fillText(text, androX + 15, y + 4);
      };

      drawEvent(100, "Fleet Launches to attack Earth! (Future)", animState.current.currentY);
      drawEvent(200, "Council Debating the attack (Present)", animState.current.currentY);
      drawEvent(300, "Council hasn't met yet (Past)", animState.current.currentY);

      // Draw Line of Simultaneity ("Now" Line)
      const currentAndroY = animState.current.currentY;
      ctx.strokeStyle = '#00fbfb';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#00fbfb';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(earthX, earthY);
      ctx.lineTo(androX, currentAndroY);
      ctx.stroke();
      ctx.shadowBlur = 0; // Reset

      // Pulse traveling along the line
      const px = earthX + (androX - earthX) * animState.current.pulseProgress;
      const py = earthY + (currentAndroY - earthY) * animState.current.pulseProgress;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Label the Line
      ctx.fillStyle = '#00fbfb';
      ctx.font = 'italic 14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('Line of Simultaneity ("Right Now")', w / 2, (earthY + currentAndroY) / 2 - 15);

      // Draw Observer on Earth
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      
      ctx.save();
      ctx.translate(earthX, earthY);
      // Tilt observer slightly based on state
      if (observer === 'toward') ctx.rotate(0.2);
      if (observer === 'away') ctx.rotate(-0.2);
      
      // Stick figure
      ctx.beginPath();
      ctx.arc(0, -25, 6, 0, Math.PI * 2); // Head
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -19);
      ctx.lineTo(0, -5); // Body
      ctx.moveTo(0, -15);
      ctx.lineTo(-8, -10); // Arm L
      ctx.moveTo(0, -15);
      ctx.lineTo(8, -10); // Arm R
      ctx.moveTo(0, -5);
      ctx.lineTo(-6, 5); // Leg L
      ctx.moveTo(0, -5);
      ctx.lineTo(6, 5); // Leg R
      ctx.stroke();
      ctx.restore();

      // Observer Label
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(
        observer === 'standing' ? 'Standing Still' : 
        observer === 'toward' ? 'Walking Toward' : 'Walking Away', 
        earthX, earthY + 30
      );

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [observer]);

  return (
    <div className="flex flex-col gap-6 w-full cursor-default mt-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${observer === 'standing' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}
          onClick={() => setObserver('standing')}
        >
          1. Standing Still
        </button>
        <button 
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${observer === 'toward' ? 'bg-secondary text-on-secondary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}
          onClick={() => setObserver('toward')}
        >
          2. Walking Toward Andromeda
        </button>
        <button 
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${observer === 'away' ? 'bg-tertiary text-on-tertiary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}
          onClick={() => setObserver('away')}
        >
          3. Walking Away
        </button>
      </div>

      <div className="bg-black rounded-lg border border-outline-variant overflow-hidden relative">
        <canvas 
          ref={canvasRef} 
          width={1000} 
          height={400} 
          className="w-full max-w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
