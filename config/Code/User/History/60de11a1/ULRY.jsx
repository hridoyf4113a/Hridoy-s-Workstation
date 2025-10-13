"use client"
import { getMovie } from "@/lib/FetchData";
import React, { useContext, useState } from "react";
import { MovieContext } from "../context/movieContext";

export default function UserInput() {
    const [title, setTitle] = useState("")
    const [desc, setDesc] = useState("");
    const { movieList, setMovieList } = useContext(MovieContext);

    const handleSubmit = async () => {
        const newMovie = {
            title,
            desc
        }
        const res = await getMovie(newMovie);
        setMovieList([...movieList, res]);

        setTitle("");
        setDesc("");
    }

    return (
        <>
            <h1 className="text-2xl font-bold text-gray-500">
                Enter your fav movie here!
            </h1>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="enter title"
                className="border-2 p-2  border-gray-700 outline-0"
            />
            <br />
            <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                type="text"
                placeholder="enter desc"
                className="border-2 p-2 mt-3 border-gray-700 outline-0"
            />
            <br />
            <button onClick={handleSubmit} className="p-2 mb-4 bg-amber-800 cursor-pointer text-black rounded font-extrabold text-xl mt-2">
                Submit
            </button>
            <hr className="mb-4 text-gray-700" />
        </>
    );
}
