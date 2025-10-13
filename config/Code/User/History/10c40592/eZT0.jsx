"use client"
import { deleteMovie, getMovie, getMovies } from "@/lib/FetchData";
import { Delete } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function ListAndInputs({ movies }) {
    const [movieList, setMovieList] = useState(movies);

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');

    const handleSubmit = async () => {
        if (!title || !desc) return;

        const newMovie = {
            title,
            desc
        }
        const res = await getMovie(newMovie)
        setMovieList([...movieList, res]);
        setTitle("");
        setDesc("");
    }

    const handleDelete = async (movieId) => {
        const res = await deleteMovie(movieId);
        toast.success(`${res.title}, deleted sussessfully!`, {
            style: {
                backgroundColor: "black",
                color: "white"
            }
        });
        //const afterDelation = movieList.filter(movie => movie._id !== movieId)
        //setMovieList(afterDelation)
        const movies = await getMovies();
        setMovieList(movies)
    }


    return (
        <div className="h-screen text-black font-semibold w-full bg-gray-900 grid grid-cols-2">
            <div className="col-span-1 grid grid-rows-2">
                <div className="row-span-1 bg-yellow-900 p-4">
                    <h1 className="text-2xl mb-2 font-extrabold ">
                        CREATE YOUR EPIC NOTE'S HERE!
                    </h1>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        type="text"
                        placeholder="Title"
                        className="p-2 w-[80%] outline-0 border-2 rounded"
                    />
                    <br />
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        type="text"
                        placeholder="Description"
                        className="resize-none w-[80%] h-[55%] p-2 mt-2 outline-0 border-2 rounded"
                    />
                    <br />
                    <button onClick={handleSubmit} className="font-extrabold text-lg tracking-widest transition-all cursor-pointer active:text-white  w-[80%] bg-black text-gray-500 py-3 rounded mt-2 ">
                        SUBMIT
                    </button>
                </div>
                <div className="row-span-1 p-4 bg-green-900">
                    {
                        !movies ? <h1>No Task Found!</h1> :

                            <ul className="list-disc ml-2">
                                {movieList.map((movie) => {
                                    return <li key={movie._id} className="flex gap-1 items-center">{movie.title}  <button className="cursor-pointer" onClick={() => handleDelete(movie._id)}> <Delete size={".9rem"} /> </button></li>
                                })}
                            </ul>
                    }
                </div>
            </div>
            <div className="col-span-1 bg-red-900">number 2</div>
        </div>
    );
}
