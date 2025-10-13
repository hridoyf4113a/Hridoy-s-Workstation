"use client";
import { getMovies } from "@/lib/FetchData";
import { createContext, useEffect, useState } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({ children }) => {
  const [movies, setMovies] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const res = await getMovies();
      setMovies(res);
    };
    fetchData();
  }, []);

  const [movieList, setMovieList] = useState(movies);

  return (
    <MovieContext.Provider value={{ movieList, setMovieList }}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContextProvider;
