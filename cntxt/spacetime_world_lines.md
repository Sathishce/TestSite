# Context: Spacetime World Lines Implementation

**Concept & Thoughts:**
We visualized Minkowski diagrams to show how objects move through time and space. The core thought was to visually enforce the speed of light as a hard boundary that physical objects cannot cross. 

**Animation Details:**
- **Coordinates:** We plotted Space on the X-axis and Time (ct) on the Y-axis. 
- **Light Cone:** Drawn as a fixed 45-degree dashed boundary. This represents the ultimate speed limit where `x = ct`.
- **World Lines:** Earth is drawn as a stationary vertical line right up the Time axis (it only moves through time). The Rocket's path tilts outward based on the velocity slider. The horizontal position at the top of the time axis is calculated as `x = v * t`. Because `v` is capped at 0.99c, the rocket's solid line approaches but is strictly clamped inside the 45-degree dashed light cone.

**Note:** This implementation focuses on the geometric slope. As velocity increases, the slope tilts, visually proving that to go faster than light, you would have to break past the 45-degree geometric boundary.
