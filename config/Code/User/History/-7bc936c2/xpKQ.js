'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({children})=> {

    const FetchData = async ()=>{
        await getMovies();
        return 
    }
    const [movieList, setMovieList]= useState()
}