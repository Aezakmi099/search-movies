// useDebounce programa un timer cada vez que cambia value; si antes de que se cumpla el timer value vuelve a cambiar, cancela el timer anterior. Solo cuando el timer llega a ejecutarse, propaga el valor al estado. Así, el valor solo "avanza" cuando el usuario deja de escribir. ⏱️

import { useState, useEffect } from "react";


export function useDebounce(value, delay = 500) {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounceValue;
}

