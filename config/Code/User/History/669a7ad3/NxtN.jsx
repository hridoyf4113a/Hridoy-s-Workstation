"use client";
import React, { useContext } from "react";
import { MovieContext } from "../context/movieContext";

export default function ShowMovieList() {
    const { movieList, setMovieList } = useContext(MovieContext);
    return (
        <>
            {movieList.map((movie) => {
                return (
                    <h1 key={movie._id} className="mt-2 font-bold text-xl">
                        {movie.title}
                    </h1>
                );
            })}
        </>
    );
}
