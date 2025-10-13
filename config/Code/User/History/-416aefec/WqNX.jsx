"use client"
import { createNote } from '@/lib/FetchData';
import React, { useState } from 'react'

export default function UserInputs({ allNotes, setAllNotes }) {

    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const handleSubmit = async () => {
        if (!title && !desc) return;
    
        const newNote = {
            title,
            desc
        }
        const note = await createNote(newNote);
        setAllNotes([...allNotes, note])
        setTitle('');
        setDesc('');
    }
    return (
        <div className="h-86.5 w-[100%] sticky dark:bg-[#181818] dark:text-neutral-300 top-10 rounded-lg shadow-md py-10 px-12 bg-white ">
            <div className="flex justify-between items-center">
                <h1 className="text-4xl font-semibold">Create Your Note!</h1>
                <button onClick={handleSubmit} className="text-xl active:text-sky-900/90 border-[.5px] border-sky-800/70 rounded px-8 py-2 font-extrabold tracking-widest hover:bg-sky-900/90 hover:text-white transition-all cursor-pointer ">
                    Save
                </button>
            </div>
            <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                type="text"
                placeholder="Title"
                className="text-3xl placeholder:tracking-wide outline-0 w-full mt-4"
            />
            <textarea
                value={desc}
                onChange={(event) => setDesc(event.target.value)}
                type="text"
                placeholder="Take a note .."
                className="text-xl placeholder:tracking-wide outline-0 resize-none w-full mt-6 h-34 "
            />
        </div>
    )
}
