import { deleteNote } from "@/lib/FetchData";
import { Edit, Trash2 } from "lucide-react";
import React from "react";
import { toast } from "react-toastify";

export default function SingleNote({ allNotes, setAllNotes, addValue, setModal, modal }) {
  const handleDelete = async (noteId) => {
    const res = await deleteNote(noteId);

    const afterDeletion = allNotes.filter((note) => note._id !== noteId);
    setAllNotes(afterDeletion);
    toast.success(`${res.title}, deleted sussessfully!`);
  };

  const handleTriggerModal = (noteId) => {
    const currNote = allNotes.find((note) => note._id === noteId)
    setModal(prev => !modal)
    addValue(currNote)
  }

  return (
    <>
      {allNotes.length === 0 ? (
        <h1 className="text-2xl text-center w-full dark:text-sky-800 mt-35 font-mono text-sky-900/70">
          Empty Notes You Got!
        </h1>
      ) : (
        allNotes.map((note) => {
          return (
            <div
              key={note._id}
              className="w-[32.5%] dark:bg-[#181818] h-50 bg-white/80 shadow-2xl rounded-lg py-4 px-5"
            >
              <div className="flex justify-between items-center mb-2.5">
                <h1 className="text-[1.33rem] text-sky-900/70 dark:text-sky-800 font-semibold font-mono tracking-wide ">
                  {note.title}
                </h1>
                <div className="flex gap-2 justify-center items-center">
                  <button
                    onClick={() => handleTriggerModal(note._id)}
                    className="cursor-pointer hover:text-green-700 dark:text-sky-900 text-sky-900/70"
                  >
                    <Edit size={"1.2rem"} />
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="cursor-pointer hover:text-red-700 dark:text-sky-900 text-sky-900/70"
                  >
                    <Trash2 size={"1.2rem"} />
                  </button>
                </div>
              </div>
              <p className="font-sans dark:text-neutral-500 leading-tight text-black/70">{note.desc}</p>
            </div>
          );
        })
      )}
    </>
  );
}
