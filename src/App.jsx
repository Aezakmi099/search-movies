// Componente principal

import "./App.css";
import { Movies } from "./Movies.jsx";
import { useDebounce } from "./hooks/useDebounce.js";
import { useMovies } from "./hooks/useMovies.js";
import { useSearch } from "./hooks/useSearch.js";

function App() {
  const { search, updateSearch, error } = useSearch();
  const debouncedSearch = useDebounce(search, 500);

  const { movies, getMovies, loading } = useMovies({ search: debouncedSearch });

  // Al tocar el boton
  const handleSubmit = (event) => {
    event.preventDefault();
    getMovies();
  };

  // Al cambiar
  const handleChange = (event) => {
    updateSearch(event.target.value); // Actualiza el valor de search
  };

  return (
    <>
      <div id="page">
        <header>
          <h1>Buscador de Peliculas</h1>
          <form onSubmit={handleSubmit}>
            <input
              value={search}
              placeholder="Avengers, Stars Wars, The Matrix..."
              onChange={handleChange}
            />
            <button type="submit">Buscar</button>
          </form>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </header>

        <main>{loading ? <p>Cargando...</p> : <Movies movies={movies} />}</main>
      </div>
    </>
  );
}

export default App;
