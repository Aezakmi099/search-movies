import { useCallback, useEffect, useRef, useState } from "react";
import { searchMovies } from "../services/movies";

export function useMovies({ search }) {
  const [result, setResult] = useState({
    key: null,
    movies: [],
    loading: false,
    error: null,
  });
  const previousSearch = useRef(search);

  useEffect(() => {
    if (!search) return;

    const controller = new AbortController();
    let cancelled = false;

    searchMovies({ search, signal: controller.signal })
      .then((movies) => {
        if (cancelled) return;
        previousSearch.current = search;
        setResult({ key: search, movies, loading: false, error: null });
      })
      .catch((e) => {
        if (cancelled || e.cause?.name === "AbortError") return;
        setResult({
          key: search,
          movies: [],
          loading: false,
          error: e.message,
        });
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [search]);

  const getMovies = useCallback(async () => {
    if (search === previousSearch.current) return;

    setResult({ key: search, movies: [], loading: true, error: null });

    try {
      const movies = await searchMovies({ search });
      previousSearch.current = search;
      setResult({ key: search, movies, loading: false, error: null });
    } catch (e) {
      if (e.cause?.name === "AbortError") return;
      setResult({ key: search, movies: [], loading: false, error: e.message });
    }
  }, [search]);

  const isCurrent = result.key === search;

  return {
    movies: isCurrent ? result.movies : [],
    loading: search ? !isCurrent : false,
    error: isCurrent ? result.error : null,
    getMovies,
  };
}
