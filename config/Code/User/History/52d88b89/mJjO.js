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

//update single data
export const updateNote = async (updatedNote) => {
  const res = await fetch(
    `http://localhost:4000/note/update/${updatedNote._id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedNote),
      cache: "no-store",
    }
  );
  const note = await res.json();
  return note;
};

//reading all data
export const getNotes = async () => {
  const res = await fetch("http://localhost:4000/notes", {
    cache: "no-store",
  });
  const notes = await res.json();
  return notes;
};

//read one
export const getNote = async (noteId) => {
  const res = await fetch(`http://localhost:4000/note/${noteId}`);
  const note = await res.json();
  return note;
};

//deleting one data
export const deleteNote = async (noteId) => {
  const res = await fetch(`http://localhost:4000/note/delete/${noteId}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
};
