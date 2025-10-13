import { getNotes, updateNote } from "@/lib/FetchData";
import React, { useState } from "react";

export default function Modal({ modal, setModal, title, setTitle, desc, setDesc, currId, setAllNotes }) {

    const handleUpdate = async () => {
        const updatedNote = {
            _id: currId,
            title,
            desc
        };

        await updateNote(updatedNote);
        const res = await getNotes();
        setAllNotes(res);
        setModal(prev => !prev);
    };


    return (
        <div className={` ${modal ? "" : "hidden"} text-xl absolute h-screen w-full backdrop-blur-sm top-0 left-0 bg-black/60 transition-all flex justify-center items-center`}>
            <div className="h-[60%] w-[50%] rounded-lg shadow-2xl text-sky-900 bg-sky-100 p-10 ">
                <h1 className="text-4xl mt-4 mb-8 const handleUpdate = async () => {
  const updatedNote = {
    _id: currId,
    title,
    desc
  };

  await updateNote(updatedNote);
  const res = await getNotes();
  setAllNotes(res);
  setModal(false); // update এর পর modal বন্ধ হবে
};
 font-semibold">Edit Current Buffer!</h1>

                <input
                    value={title ?? ""}
                    onChange={(event) => setTitle(event.target.value)}
                    type="text"
                    placeholder="Title"
                    className="text-3xl py-2 outline-0 w-full mt-4"
                />
                <textarea
                    value={desc ?? ""}
                    onChange={(event) => setDesc(event.target.value)}
                    placeholder="Take a note .."
                    className="text-xl outline-0 resize-none w-full mt-6 h-42 "
                />

                <div className="mt-10 flex gap-4 justify-end">
                    <button onClick={() => setModal(prev => !prev)} className="text-xl active:text-red-900/90 border-[.5px] border-red-800/70 rounded px-8 py-4 font-extrabold tracking-widest text-red-700 hover:bg-red-900/90 hover:text-white transition-all cursor-pointer ">
                        Cancle
                    </button>
                    <button onClick={() => handleUpdate(currId)} className="text-xl active:text-sky-900/90 border-[.5px] border-sky-800/70 rounded px-8 py-4 font-extrabold tracking-widest hover:bg-sky-900/90 hover:text-white transition-all cursor-pointer ">
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
}
