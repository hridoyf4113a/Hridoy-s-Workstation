"use client";
import { FileText } from "lucide-react";
import React, { useImperativeHandle, useState } from "react";
import SingleNote from "./SingleNote";
import UserInputs from "./UserInputs";
import Modal from "./Modal";
import { useTheme } from "next-themes";

export default function Notes({ notes }) {
  const [allNotes, setAllNotes] = useState(notes);
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [currId, setCurrId] = useState();

  const addingValueOnModalInput = (currNote) => {
    setTitle(currNote.title ?? "");
    setDesc(currNote.desc ?? "");
    setCurrId(currNote._id);
  };
  const { theme , setTheme } = useTheme()
  console.log(theme)

  return (
    <>
      <UserInputs allNotes={allNotes} setAllNotes={setAllNotes} />

      <div className="w-full flex">
        <div className="flex items-center gap-3 mt-15 rounded-md">
          <FileText size={"1.5rem"} strokeWidth={"3"} className="" />
          <h1 className="mt-1 tracking-wide text-2xl font-semibold">
            My Notes
          </h1>
        </div>
      </div>

      <p className=" mt-3.5 font-mono text-sky-900/60 mb-1 text-sm">
        Recently viewed
      </p>

      <div className="w-full flex rounded-lg flex-wrap gap-4 relative h-107.5 overflow-y-scroll no-scrollbar">
        <SingleNote
          addValue={addingValueOnModalInput}
          modal={modal}
          setModal={setModal}
          allNotes={allNotes}
          setAllNotes={setAllNotes}
        />
      </div>
      <Modal
        allNotes={allNotes}
        currId={currId}
        title={title}
        setTitle={setTitle}
        desc={desc}
        setDesc={setDesc}
        modal={modal}
        setModal={setModal}
        setAllNotes={setAllNotes}
      />
    </>
  );
}
