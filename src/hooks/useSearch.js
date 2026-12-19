// Custom Hook que gestiona como se buscan las pelis

import { useState } from "react";

export function useSearch() {
  const [search, updateSearchState] = useState("");
  const [touched, setTouched] = useState(false);

  const updateSearch = (value) => {
    if (value !== "") setTouched(true);
    updateSearchState(value);
  };

  let error = null;

  if (touched) {
    if (search === "") {
      error = "No puedes hacer una busqueda vacia";
    } else if (search.length < 3) {
      error = "No puede hacer una busqueda con menos de 3 caracteres";
    } else if (search.match(/^\d+$/)) {
      error = "No se puede hacer una busqueda con un numero";
    } else if (search.toLowerCase() === "leo es gay") {
      error = "Que tan fuerte te pegan en casa ?";
    }
  }

  return { search, updateSearch, error };
}
