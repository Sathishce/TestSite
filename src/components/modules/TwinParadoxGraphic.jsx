import React, { useEffect, useRef } from 'react';

export function TwinParadoxGraphic() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let progress = 0; // 0 to 1

    const draw = () => {
      progress += 0.002;
      if (progress > 1.2) progress = 0; // Pause at end

      const p = Math.min(progress, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      const earthX = 100;
      const starX = 700;
      const y = h / 2 + 20;

      // Draw Star
      ctx.fillStyle = '#ffdfa0';
      ctx.shadowColor = '#ffdfa0';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(starX, y, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw Earth
      ctx.fillStyle = '#0055ff';
      ctx.beginPath();
      ctx.arc(earthX, y, 30, 0, Math.PI * 2);
      ctx.fill();

      // Rocket Position
      let rx = earthX;
      if (p < 0.5) {
        rx = earthX + (p / 0.5) * (starX - earthX);
      } else {
        rx = starX - ((p - 0.5) / 0.5) * (starX - earthX);
      }

      // Draw Rocket
      ctx.fillStyle = '#ff4444';
      ctx.beginPath();
      ctx.moveTo(p < 0.5 ? rx + 20 : rx - 20, y);
      ctx.lineTo(p < 0.5 ? rx - 15 : rx + 15, y - 10);
      ctx.lineTo(p < 0.5 ? rx - 15 : rx + 15, y + 10);
      ctx.fill();

      // Clocks
      const aliceAge = p * 10;
      const bobAge = p * 6; // Time runs slower at 80% light speed (gamma = 0.6)

      const drawClock = (cx, cy, age, label, color) => {
        ctx.fillStyle = '#111';
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = '#fff';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, cy - 35);
        
        ctx.font = 'bold 16px Inter';
        ctx.fillStyle = color;
        ctx.fillText(age.toFixed(1) + 'y', cx, cy + 6);
      };

      drawClock(earthX, y - 80, aliceAge, 'Alice (Earth)', '#00fbfb');
      drawClock(rx, y - 80, bobAge, 'Bob (Rocket)', '#ffabf3');

      // Distance Line
      ctx.strokeStyle = '#ffffff40';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(earthX, y + 40);
      ctx.lineTo(starX, y + 40);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Inter';
      ctx.fillText('Distance: 4 Light Years', w/2, y + 55);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="bg-black rounded-lg border border-outline-variant overflow-hidden mt-4">
      <canvas ref={canvasRef} width={800} height={250} className="w-full max-w-full h-auto object-contain" />
    </div>
  );
}
