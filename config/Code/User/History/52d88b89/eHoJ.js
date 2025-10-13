//creating new data
export const createNote = async (newNote) => {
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

export const getNote = async (noteId) => {
  const res = await fetch(`http://localhost:4000/note/delete/${noteId}`, {
    method: "DELETE",
  });
  return data;
};

//deleting one data
export const deleteNotes = async (noteId) => {
  const res = await fetch(`http://localhost:4000/note/delete/${noteId}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
};
