  //creating new data
export const createNewNote = async (newNote) => {
  const res = await fetch("http://localhost:4000/note/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newNote),
    cache: "no-store",
  });
  const note = await res.json();
  return note;
};

  //reading all data
export const getNotes = async () => {
  const res = await fetch("http://localhost:4000/notes", {
    cache: "no-store",
  });
  const notes = res.json();
  return notes;
};

  //deleting one data
export const deleteNotes = async (noteId) => {
  const objNoteId = {
    id: noteId,
  };
  const res = await fetch("http://localhost:4000/note/delete", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(objNoteId),
  });
  const data = await res.json();
  return data;
};
