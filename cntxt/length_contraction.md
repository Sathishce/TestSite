# Context: Length Contraction Implementation

**Concept & Thoughts:**
We implemented length contraction based on the concept of relative frames of reference. Our thought was to explicitly show that what shrinks depends entirely on who is looking. We used a persona tab switcher to flip the entire reality of the canvas.

**Animation Details:**
- **Earth Observer Frame:** The background grid remains stationary and evenly spaced. The rocket is animated as moving across the screen, and its width is dynamically calculated as `L = L0 / gamma`. As velocity approaches *c*, the rocket squishes horizontally into a pancake.
- **Astronaut Frame:** The rocket is drawn perfectly stationary and un-squished in the center of the screen (`L0`). However, the background grid's spacing is shrunk by `gamma`, and the entire grid slides backwards to simulate the universe rushing past the stationary astronaut.

**Note:** The physical implementation strictly toggles which object (the ship or the grid) applies the `1/gamma` division based on the selected persona tab.
