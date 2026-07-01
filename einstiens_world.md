Act as an expert frontend engineer specializing in educational interactive visualizers. Build a single-page static React application using Tailwind CSS for styling and HTML5 Canvas for animations. The site must be dedicated to Einstein's relativity theories, customized for 10th-grade comprehension.

Technical Architecture Guidelines:
1. Design Philosophy: Deep Space Elegant. Background must be pitch black (#000000). Use subtle glowing borders for container cards. Use high-contrast glowing accent elements for interactive components (e.g., bright cyan for motion, magenta for gravity, amber for formulas).
2. State Management: Every module must share a common state pattern:
   - A variable parameter slider (Velocity 'v' from 0 to 0.99c, or Mass 'M' from 0 to max).
   - A persona state tab switcher ("Earth Observer", "Astronaut", "Physicist").
3. Rendering Logic: 
   - Use an HTML5 <canvas> inside a custom React hook or useEffect block to draw animations based on the current parameter slider and persona tab.
   - Re-render the canvas dynamically on every animation frame or slider adjustment.
   - Display the primary physics equation using a readable monospace layout. Parse values dynamically inside the equation text based on the slider state.

Implement These Exact Interactive Modules:
- Module 1 (Time Dilation): Lorentz factor calculation. Animation shows light bouncing between two mirrors inside a moving rocket. Earth view shows a diagonal path (longer time), Astronaut view shows straight vertical path (normal time).
- Module 2 (Length Contraction): Rocket moving past a grid. Earth view shows the rocket shortening horizontally as velocity approaches 0.99c. Astronaut view shows the rocket fixed and the external grid/ruler shortening.
- Module 3 (Gravitational Lensing): A background star field grid. A heavy celestial mass sits in the center. Moving the mass slider warps the coordinates of the background grid using Einstein's deflection angle formula.
- Module 4 (Spacetime World Lines): A 2D Minkowski diagram coordinate system (X axis space, Y axis time). Draw a 45-degree dashed boundary for the light cone. Plot a vertical static line for Earth, and a variable sloped line for the astronaut that approaches but never crosses the 45-degree light boundary as velocity scales.
- Paradoxes Section: Clean accordion panels explaining the Twin Paradox and Barn-Pole paradox with simple step-by-step schematics.

Ensure all layout structures stack vertically on screens smaller than 768px and split into distinct visualization and control columns on desktop environments.