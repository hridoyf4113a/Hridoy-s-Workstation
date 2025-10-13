"use client"
import React, { useContext } from 'react'
import { MovieContext } from '../context/movieContext'

export default function ShowMovieList() {
    const [movieList, setMovieList] = useContext(MovieContext);
    return (
        <>
            <h1 className='mt-2 font-bold text-xl'>Movie Title</h1>
        </>
    )
}
