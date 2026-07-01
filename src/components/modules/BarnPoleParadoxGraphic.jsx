import React, { useEffect, useRef, useState } from 'react';

export function BarnPoleParadoxGraphic() {
  const canvasRef = useRef(null);
  const [frame, setFrame] = useState('barn'); // 'barn' | 'runner'

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let progress = 0;

    const draw = () => {
      progress += 0.0025;
      if (progress > 1.2) progress = 0;
      const p = Math.min(progress, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const y = h / 2;

      let barnX, barnW, poleX, poleW;
      let leftDoorClosed = false;
      let rightDoorClosed = false;

      if (frame === 'barn') {
        // Barn Frame: Barn is 200 wide, stationary at x=300
        barnW = 200;
        barnX = 300;
        
        // Pole is length contracted to 200, moving right
        poleW = 200;
        poleX = (p * 1000 - 100) - poleW; // front of pole is at poleX + poleW
        
        // Doors close simultaneously when pole perfectly aligns
        const poleFront = poleX + poleW;
        if (poleFront >= 490 && poleFront <= 510) {
          leftDoorClosed = true;
          rightDoorClosed = true;
        }
      } else {
        // Runner Frame: Pole is 400 wide, stationary at x=200
        poleW = 400;
        poleX = 200;

        // Barn is length contracted to 100, moving left
        barnW = 100;
        barnX = 900 - p * 1000;
        
        // Right door (back of barn) closes when it hits right side of pole
        const barnRight = barnX + barnW;
        if (barnRight >= 590 && barnRight <= 610) {
          rightDoorClosed = true;
        }
        
        // Left door (front of barn) closes when it hits left side of pole
        if (barnX >= 190 && barnX <= 210) {
          leftDoorClosed = true;
        }
      }

      // Draw Barn
      ctx.fillStyle = '#ffffff10';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.fillRect(barnX, y - 40, barnW, 80);
      ctx.strokeRect(barnX, y - 40, barnW, 80);
      
      ctx.fillStyle = '#fff';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(`Barn (Length: ${barnW}m)`, barnX + barnW/2, y - 50);

      // Draw Pole
      ctx.fillStyle = '#ffabf3';
      ctx.fillRect(poleX, y - 5, poleW, 10);
      ctx.fillStyle = '#ffabf3';
      ctx.fillText(`Pole (Length: ${poleW}m)`, poleX + poleW/2, y + 25);

      // Draw Doors
      const drawDoor = (x, isClosed) => {
        ctx.strokeStyle = isClosed ? '#ff4444' : '#44ff44';
        ctx.lineWidth = 6;
        ctx.beginPath();
        if (isClosed) {
          ctx.moveTo(x, y - 40);
          ctx.lineTo(x, y + 40);
        } else {
          ctx.moveTo(x, y - 40);
          ctx.lineTo(x, y - 20); // open door
        }
        ctx.stroke();
      };

      drawDoor(barnX, leftDoorClosed);
      drawDoor(barnX + barnW, rightDoorClosed);

      // Text Status
      ctx.fillStyle = '#00fbfb';
      ctx.font = 'italic 16px Inter';
      ctx.textAlign = 'left';
      if (frame === 'barn') {
        if (leftDoorClosed) ctx.fillText("SIMULTANEOUS! Both doors closed!", 50, 40);
      } else {
        if (rightDoorClosed) ctx.fillText("Right door closed first!", 50, 40);
        if (leftDoorClosed) ctx.fillText("Left door closed much later!", 50, 60);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [frame]);

  return (
    <div className="flex flex-col gap-4 mt-4 w-full">
      <div className="flex gap-4">
        <button 
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${frame === 'barn' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}
          onClick={() => setFrame('barn')}
        >
          Barn Observer (Stationary Barn)
        </button>
        <button 
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${frame === 'runner' ? 'bg-secondary text-on-secondary' : 'bg-surface-container text-on-surface hover:bg-surface-container-high'}`}
          onClick={() => setFrame('runner')}
        >
          Runner Observer (Stationary Pole)
        </button>
      </div>
      <div className="bg-black rounded-lg border border-outline-variant overflow-hidden relative">
        <canvas ref={canvasRef} width={800} height={200} className="w-full max-w-full h-auto object-contain" />
      </div>
    </div>
  );
}
