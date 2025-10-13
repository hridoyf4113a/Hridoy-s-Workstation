'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({children})=> {
    const 
    const fetchData = async ()=>{
       const res =  await getMovies();   
    }
    fetchData()
    
    const [movieList, setMovieList]= useState();

    return <MovieContext.Provider value={{movieList, setMovieList}}>
        {children}
    </MovieContext.Provider>
}

export default MovieContextProvider;