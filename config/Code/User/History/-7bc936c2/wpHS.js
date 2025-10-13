'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

export default async function movieContextProvider({children}){
    const movies = await getMovies();
    const [movieList, setMovieList]= useState(movies)
}