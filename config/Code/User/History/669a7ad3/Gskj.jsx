"use client"
import React, { useContext } from 'react'
import { MovieContext } from '../context/movieContext'

export default function ShowMovieList() {
    const [movieList, setMovieList] = useContext(MovieContext);
    return (
        <>
        {
            movieList.map((movie)=> {
                return 
            })
        }
        </>
    )
}
