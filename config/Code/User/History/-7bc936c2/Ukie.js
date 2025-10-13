'use client'
import { getMovies } from "@/lib/FetchData";
import { createContext, useState } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({children})=> {

    const FetchData = async ()=>{
       const res =  await getMovies();
        return res;
    }
    FetchData();
    const [movieList, setMovieList]= useState()
}