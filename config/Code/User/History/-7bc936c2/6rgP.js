'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

const movieContextProvider = async ({children})=> {
    const [movieList, setMovieList]= useState()
}