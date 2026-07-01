# Context: Gravitational Lensing Implementation

**Concept & Thoughts:**
For gravitational lensing, we thought about it as a 2D particle simulation rather than a full spacetime manifold curve. We wanted to visually show photons struggling against a central gravitational pull while trying to reach Earth from a distant star.

**Animation Details:**
- **Photons:** Emitted as amber dots from a fixed "Star" point, fanning out in a spread angle. 
- **Black Hole:** Placed in the center. Its mass `M` is controlled by a slider. The event horizon is approximated as `M * 3`. Any photon entering this radius is deleted from the active array.
- **Deflection Logic:** As photons pass, their velocity vectors are modified by adding a pull directed towards the center. We used a simplified math approach: `deflection = (M * 2.5) / (r^2)`. After applying the pull, we forcefully normalize the vector back to a constant length to maintain the speed of light `c`.

**Note:** The deflection physics is a creative visual approximation designed to look correct on a 2D canvas, forcefully keeping photon speeds constant despite the artificial gravity pull.
