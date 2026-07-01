import { useState, useCallback } from 'react';

export const PERSONAS = {
  EARTH: 'Earth Observer',
  ASTRONAUT: 'Astronaut',
  PHYSICIST: 'Physicist',
};

export function useRelativityState(initialSliderValue = 0) {
  const [sliderValue, setSliderValue] = useState(initialSliderValue);
  const [persona, setPersona] = useState(PERSONAS.EARTH);

  const handleSliderChange = useCallback((e) => {
    setSliderValue(parseFloat(e.target.value));
  }, []);

  const handlePersonaChange = useCallback((newPersona) => {
    setPersona(newPersona);
  }, []);

  return {
    sliderValue,
    setSliderValue,
    handleSliderChange,
    persona,
    setPersona,
    handlePersonaChange,
  };
}
