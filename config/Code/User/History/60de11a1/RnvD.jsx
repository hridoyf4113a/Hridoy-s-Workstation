"use client"
import React, { useState } from "react";

export default function UserInput() {
    const [title, setTitle] = useState("")
    const [desc, setDesc] = useState("");
    return (
        <>
            <h1 className="text-2xl font-bold text-gray-500">
                Enter your fav movie here!
            </h1>
            <input
                value={ }
                type="text"
                placeholder="enter title"
                className="border-2 p-2  border-gray-700 outline-0"
            />
            <br />
            <textarea
                type="text"
                placeholder="enter desc"
                className="border-2 p-2 mt-3 border-gray-700 outline-0"
            />
            <br />
            <button className="p-2 mb-4 bg-amber-800 cursor-pointer text-black rounded font-extrabold text-xl mt-2">
                Submit
            </button>
            <hr className="mb-4 text-gray-700" />
        </>
    );
}
