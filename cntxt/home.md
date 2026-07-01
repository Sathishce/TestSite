# Context: Home Page Implementation

**Concept & Thoughts:**
The Home page serves as the central hub for the interactive visualizer. Our thought was to clearly separate Special Relativity (which deals with constant speeds and flat spacetime) from General Relativity (which deals with mass and curved spacetime).

**Implementation Details:**
- **Layout:** A clean, vertical scrolling layout. It starts with a prominent header with a glowing text effect.
- **Special Relativity Section:** Groups the `TimeDilation`, `LengthContraction`, and `SpacetimeWorldLines` modules together. This section uses cyan/primary accent colors.
- **General Relativity Section:** Contains the `GravitationalLensing` module. This section shifts the visual theme to magenta/secondary accent colors.

**Note:** The Home page acts purely as a structural container, utilizing our custom UI components to display the interactive physics modules in a logical progression.
