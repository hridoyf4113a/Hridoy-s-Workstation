'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

const movieContextProvider = ({children})=> {
    const [movieList, setMovieList]= useState()
}