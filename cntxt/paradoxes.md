# Context: Paradoxes Implementation

**Concept & Thoughts:**
We implemented the paradoxes section using a custom accordion UI to keep the information digestible. Our core thought was to break down complex thought experiments (Twin, Barn-Pole, Andromeda) into three simple steps: The Setup, The Paradox, and The Resolution.

**Implementation Details:**
- **Accordion:** A custom React component that expands/collapses smoothly to reveal the content of each paradox.
- **Twin Paradox:** Focuses on the asymmetry of acceleration as the resolution. We used a visual code block to show the mathematical proof that Bob is younger than Alice by calculating `Rocket Time = 10 * gamma`.
- **Barn-Pole Paradox:** Resolves the issue using the relativity of simultaneity. It explains that the front and back doors closing simultaneously for the stationary observer do *not* happen simultaneously for the runner.
- **Andromeda Paradox:** Explains how changing walking speed on Earth radically tilts the "Line of Simultaneity" millions of light-years away.

**Note:** The goal was not to simulate these mathematically, but to provide clean, step-by-step schematics and intuitive text explanations to resolve the mind-bending contradictions.
