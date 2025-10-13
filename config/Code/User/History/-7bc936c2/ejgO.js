"use client";
import { getMovies } from "@/lib/FetchData";
import { createContext, useEffect, useState } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({ children }) => {

  const [movieList, setMovieList] = useState(movies);
  
  useEffect(() => {
    const fetchData = async () => {
      const res = await getMovies();
    };
    fetchData();
  }, []);


  return (
    <MovieContext.Provider value={{ movieList, setMovieList }}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContextProvider;
