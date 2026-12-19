// Hace el fetch a la API y obtener las pelis
// Mappea las pelis para no depender de la API por si algun dia se cambia

const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const searchMovies = async ({ search, signal }) => {
  if (search === "") return [];

  const params = new URLSearchParams({
    apikey: API_KEY,
    s: search,
  });

  try {
    const response = await fetch(`${API_URL}?${params}`, { signal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    const json = await response.json();

    // OMDB devuelve {Response: "False", Error: "..." } cuando no hay resultados
    if (json.Response === "False") {
      // "Movie not found!" es sin resultados -> no es error
      if (json.Error === "Movie not found!") return [];
      // Cualquier otro Error (API key invalida, etc) si es un error
      throw new Error(json.Error ?? "Error desconocido de OMDB");
    }

    return (json.Search ?? []).map((movie) => ({
      id: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
    }));
  } catch (e) {
    throw new Error("Error al buscar películas", { cause: e });
  }
};
