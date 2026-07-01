import React, { useEffect, useRef, useState } from 'react';
import { GlassCard } from '../ui/GlassCard';

export function TimeDilationPerspective() {
  const leftCanvasRef = useRef(null);
  const rightCanvasRef = useRef(null);
  
  const [selectedLeft, setSelectedLeft] = useState('red'); // 'red' | 'blue'
  const [selectedRight, setSelectedRight] = useState('earth'); // 'earth' | 'ship'

  // Keep references to targets for smooth animation inside the loop
  const targets = useRef({
    phi: 0, 
    beta: 0
  });

  useEffect(() => {
    targets.current.phi = selectedLeft === 'blue' ? Math.PI / 6 : 0;
    targets.current.beta = selectedRight === 'ship' ? -0.6 : 0;
  }, [selectedLeft, selectedRight]);

  useEffect(() => {
    const leftCanvas = leftCanvasRef.current;
    const leftCtx = leftCanvas.getContext('2d');
    
    const rightCanvas = rightCanvasRef.current;
    const rightCtx = rightCanvas.getContext('2d');
    
    let animationFrameId;
    let progress = 0; 
    let currentPhi = 0;
    let currentBeta = 0;

    const drawCar = (ctx, x, y, angle, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      // Car body
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-10, -20, 20, 40, 5); 
      ctx.fill();
      
      // Windshield
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.roundRect(-8, -10, 16, 12, 2);
      ctx.fill();
      
      // Headlights
      ctx.fillStyle = '#ffdfa0';
      ctx.beginPath();
      ctx.arc(-6, -20, 3, 0, Math.PI * 2);
      ctx.arc(6, -20, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawRoad = (ctx, x1, y1, x2, y2) => {
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 36;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      
      ctx.strokeStyle = '#555555';
      ctx.lineWidth = 40;
      ctx.globalCompositeOperation = 'destination-over';
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.setLineDash([15, 15]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const draw = () => {
      progress += 0.003;
      if (progress > 1.2) progress = 0; 

      // Smoothly interpolate transforms
      currentPhi += (targets.current.phi - currentPhi) * 0.1;
      currentBeta += (targets.current.beta - currentBeta) * 0.1;

      const p = Math.min(progress, 1);

      const w1 = leftCanvas.width;
      const h1 = leftCanvas.height;
      leftCtx.clearRect(0, 0, w1, h1);

      const w2 = rightCanvas.width;
      const h2 = rightCanvas.height;
      rightCtx.clearRect(0, 0, w2, h2);

      const originX = w1 / 2;
      const originY = h1 - 40;

      // ==========================================
      // --- LEFT CANVAS: Euclidean Space ---
      // ==========================================
      const maxDistance = h1 - 150; 
      const S_euclid = maxDistance * 0.8; 
      
      // Draw Grid (Rotated)
      leftCtx.strokeStyle = '#ffffff10';
      leftCtx.lineWidth = 1;
      const rotatePt = (x, y, phi) => {
        const xp = x * Math.cos(phi) - y * Math.sin(phi);
        const yp = x * Math.sin(phi) + y * Math.cos(phi);
        return { x: originX + xp, y: originY - yp };
      };
      
      for (let x = -800; x <= 800; x += 50) {
        const p1 = rotatePt(x, -200, currentPhi);
        const p2 = rotatePt(x, 800, currentPhi);
        leftCtx.beginPath(); leftCtx.moveTo(p1.x, p1.y); leftCtx.lineTo(p2.x, p2.y); leftCtx.stroke();
      }
      for (let y = -200; y <= 800; y += 50) {
        const p1 = rotatePt(-800, y, currentPhi);
        const p2 = rotatePt(800, y, currentPhi);
        leftCtx.beginPath(); leftCtx.moveTo(p1.x, p1.y); leftCtx.lineTo(p2.x, p2.y); leftCtx.stroke();
      }

      leftCtx.fillStyle = '#ffffff';
      leftCtx.font = 'italic 24px "Inter"';
      leftCtx.textAlign = 'center';
      leftCtx.fillText('S² = y² + x²', originX, 40);

      // Directions in active frame
      const redDx = -Math.sin(currentPhi);
      const redDy = Math.cos(currentPhi);
      const blueDx = -Math.sin(Math.PI/6 - currentPhi);
      const blueDy = Math.cos(Math.PI/6 - currentPhi);

      // Roads
      drawRoad(leftCtx, originX, originY, originX + redDx * 800, originY - redDy * 800);
      drawRoad(leftCtx, originX, originY, originX + blueDx * 800, originY - blueDy * 800);

      // Circle (Invariant under rotation!)
      leftCtx.strokeStyle = '#ffabf3'; 
      leftCtx.lineWidth = 4;
      leftCtx.beginPath();
      leftCtx.arc(originX, originY, S_euclid, Math.PI, 2 * Math.PI);
      leftCtx.stroke();

      // Update positions
      const currentDist = p * maxDistance;
      const c1x = originX + redDx * currentDist;
      const c1y = originY - redDy * currentDist;
      const c2x = originX + blueDx * currentDist;
      const c2y = originY - blueDy * currentDist;
      
      // Draw Cars
      drawCar(leftCtx, c1x, c1y, currentPhi, '#ff4444');
      drawCar(leftCtx, c2x, c2y, -(Math.PI/6 - currentPhi), '#4488ff');

      // Coordinate Y Reference Line
      const refY = selectedLeft === 'red' ? c1y : c2y;
      leftCtx.strokeStyle = '#ffffff'; // Made pure white
      leftCtx.setLineDash([8, 8]); // Made dashes longer
      leftCtx.lineWidth = 2; // Made line thicker
      leftCtx.beginPath();
      leftCtx.moveTo(originX - w1/2, refY);
      leftCtx.lineTo(originX + w1/2, refY);
      leftCtx.stroke();
      leftCtx.setLineDash([]);

      if (currentDist >= S_euclid) {
          leftCtx.fillStyle = '#ffabf3';
          leftCtx.font = '16px "Inter"';
          leftCtx.fillText('100 miles', originX + S_euclid/1.5, originY - S_euclid/1.5);
      }

      leftCtx.fillStyle = '#ffffff';
      leftCtx.font = '14px "Inter"';
      leftCtx.fillText('Click to swap frame', 80, 20);

      // ==========================================
      // --- RIGHT CANVAS: Minkowski Spacetime ---
      // ==========================================
      const maxTime = h2 - 150;
      const S_minkowski = maxTime * 0.6; 
      
      // Draw Grid (Lorentz Boosted)
      rightCtx.strokeStyle = '#ffffff10';
      rightCtx.lineWidth = 1;
      const gamma_b = 1 / Math.sqrt(1 - currentBeta*currentBeta);
      const boostPt = (x, t) => {
        const xp = gamma_b * (x - currentBeta * t);
        const tp = gamma_b * (t - currentBeta * x);
        return { x: originX + xp, y: originY - tp };
      };

      for (let x = -800; x <= 800; x += 50) {
        const p1 = boostPt(x, -200);
        const p2 = boostPt(x, 800);
        rightCtx.beginPath(); rightCtx.moveTo(p1.x, p1.y); rightCtx.lineTo(p2.x, p2.y); rightCtx.stroke();
      }
      for (let t = -200; t <= 800; t += 50) {
        const p1 = boostPt(-800, t);
        const p2 = boostPt(800, t);
        rightCtx.beginPath(); rightCtx.moveTo(p1.x, p1.y); rightCtx.lineTo(p2.x, p2.y); rightCtx.stroke();
      }

      rightCtx.fillStyle = '#ffffff';
      rightCtx.font = 'italic 24px "Inter"';
      rightCtx.textAlign = 'center';
      rightCtx.fillText('S² = t² - x²', originX, 40);

      // Light lines (Invariant!)
      rightCtx.strokeStyle = '#ffdfa0'; 
      rightCtx.lineWidth = 3;
      rightCtx.beginPath();
      rightCtx.moveTo(originX, originY);
      rightCtx.lineTo(originX - 800, originY - 800);
      rightCtx.moveTo(originX, originY);
      rightCtx.lineTo(originX + 800, originY - 800);
      rightCtx.stroke();
      rightCtx.fillStyle = '#ffdfa0';
      rightCtx.font = '16px "Inter"';
      rightCtx.fillText('Light', originX - maxTime/1.2, originY - maxTime/1.2 + 20);
      rightCtx.fillText('Light', originX + maxTime/1.2, originY - maxTime/1.2 + 20);

      // Worldlines in active frame
      const V_SHIP = -0.6; 
      const vE = -currentBeta;
      const vS = (V_SHIP - currentBeta) / (1 - currentBeta * V_SHIP);

      rightCtx.strokeStyle = '#ffffff';
      rightCtx.lineWidth = 4;
      rightCtx.beginPath();
      rightCtx.moveTo(originX, originY);
      rightCtx.lineTo(originX + vE * 800, originY - 800);
      rightCtx.moveTo(originX, originY);
      rightCtx.lineTo(originX + vS * 800, originY - 800);
      rightCtx.stroke();

      // Hyperbola (Invariant!)
      rightCtx.strokeStyle = '#ffabf3';
      rightCtx.lineWidth = 4;
      rightCtx.beginPath();
      for (let px = -w2/2; px <= w2/2; px += 5) {
          const pt = Math.sqrt(S_minkowski*S_minkowski + px*px);
          const drawX = originX + px;
          const drawY = originY - pt;
          if (px === -w2/2) rightCtx.moveTo(drawX, drawY);
          else rightCtx.lineTo(drawX, drawY);
      }
      rightCtx.stroke();

      // Positions at current coordinate time
      const currentTime = p * maxTime;
      const cl1x = originX + vE * currentTime;
      const cl1y = originY - currentTime;
      const properTime1 = currentTime * Math.sqrt(Math.max(0, 1 - vE*vE));
      
      const cl2x = originX + vS * currentTime;
      const cl2y = originY - currentTime;
      const properTime2 = currentTime * Math.sqrt(Math.max(0, 1 - vS*vS));

      // Draw Clocks
      const drawClock = (x, y, pTime, label, color) => {
          rightCtx.fillStyle = '#ffffff';
          rightCtx.beginPath();
          rightCtx.arc(x, y, 22, 0, 2 * Math.PI); 
          rightCtx.fill();
          
          rightCtx.strokeStyle = color;
          rightCtx.lineWidth = 4;
          rightCtx.stroke();
          
          for (let i = 0; i < 12; i++) {
              const ang = (i * Math.PI) / 6;
              rightCtx.strokeStyle = '#999';
              rightCtx.lineWidth = 2;
              rightCtx.beginPath();
              rightCtx.moveTo(x + 15 * Math.cos(ang), y + 15 * Math.sin(ang));
              rightCtx.lineTo(x + 20 * Math.cos(ang), y + 20 * Math.sin(ang));
              rightCtx.stroke();
          }

          const handAngle = (pTime / (maxTime * 0.8)) * Math.PI * 2 - Math.PI / 2;
          rightCtx.strokeStyle = color;
          rightCtx.lineWidth = 4;
          rightCtx.beginPath();
          rightCtx.moveTo(x, y);
          rightCtx.lineTo(x + 14 * Math.cos(handAngle), y + 14 * Math.sin(handAngle));
          rightCtx.stroke();

          rightCtx.fillStyle = '#111';
          rightCtx.beginPath();
          rightCtx.arc(x, y, 3, 0, Math.PI * 2);
          rightCtx.fill();

          rightCtx.fillStyle = '#ffffff';
          rightCtx.font = 'bold 16px "Inter"';
          rightCtx.fillText(label, x, y - 30);
      };

      drawClock(cl1x, cl1y, properTime1, 'Earth', '#00fbfb');
      drawClock(cl2x, cl2y, properTime2, 'Spaceship', '#ffabf3');

      // Coordinate Time Reference Line
      rightCtx.strokeStyle = '#ffffff'; // Made pure white
      rightCtx.setLineDash([8, 8]); // Made dashes longer
      rightCtx.lineWidth = 2; // Made line thicker
      rightCtx.beginPath();
      rightCtx.moveTo(originX - w2/2, originY - currentTime);
      rightCtx.lineTo(originX + w2/2, originY - currentTime);
      rightCtx.stroke();
      rightCtx.setLineDash([]);

      if (currentTime >= S_minkowski) {
          rightCtx.fillStyle = '#ffabf3';
          rightCtx.font = '16px "Inter"';
          rightCtx.fillText('3 years', originX + S_minkowski/2, originY - Math.sqrt(S_minkowski*S_minkowski + (S_minkowski/2)*(S_minkowski/2)) - 10);
      }

      rightCtx.fillStyle = '#ffffff';
      rightCtx.font = '14px "Inter"';
      rightCtx.textAlign = 'left';
      rightCtx.fillText('Click to swap frame', 20, 20);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <GlassCard className="p-6 md:p-8 flex flex-col gap-8 w-full max-w-container-max mx-auto cursor-default">
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="font-sans text-headline-sm text-primary mb-4">Geometry of the Universe</h2>
          <div className="text-body-md text-on-surface-variant space-y-4">
              <p>
                In our everyday <strong>Euclidean Space</strong> (Left), the distance formula is <code className="text-tertiary-fixed bg-surface px-1 rounded">S² = y² + x²</code>. Points that are equally far from the origin form a <strong>Circle</strong>.
              </p>
              <p>
                But our universe operates on <strong>Minkowski Spacetime</strong> (Right). The formula has a minus sign: <code className="text-secondary-fixed bg-surface px-1 rounded">S² = t² - x²</code>. Here, points that have experienced the exact same proper time (like 3 years) form a <strong>Hyperbola</strong>!
              </p>
              <p className="p-4 bg-surface-container-high rounded-lg border-l-4 border-l-secondary-fixed">
                <strong>True Perspective:</strong> Click the canvases to change your frame of reference! 
                <br /><br />
                Notice how rotating Euclidean space preserves the circle, while applying a Lorentz Boost to Spacetime perfectly preserves the hyperbola and the 45-degree light cone! This proves that time dilation is completely symmetric.
              </p>
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px]">
          <div className="flex-1 bg-black rounded-lg border border-outline-variant overflow-hidden relative min-h-[400px]">
            <canvas 
              ref={leftCanvasRef} 
              width={500} 
              height={500} 
              className="w-full h-full object-contain cursor-pointer"
              onClick={() => setSelectedLeft(prev => prev === 'red' ? 'blue' : 'red')}
            />
          </div>
          <div className="flex-1 bg-black rounded-lg border border-outline-variant overflow-hidden relative min-h-[400px]">
            <canvas 
              ref={rightCanvasRef} 
              width={500} 
              height={500} 
              className="w-full h-full object-contain cursor-pointer"
              onClick={() => setSelectedRight(prev => prev === 'earth' ? 'ship' : 'earth')}
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
