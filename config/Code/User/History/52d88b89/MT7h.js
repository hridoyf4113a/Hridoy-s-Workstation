export const createNewNote = async (newNote) => {     //creating new data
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


export const getNotes = async () => {     //reading all data
  const res = await fetch("http://localhost:4000/movies", {
    cache: "no-store",
  });
  const notes = res.json();
  return notes;
};


export const deleteNotes = async (noteId) => {      //deleting single data
  const objNoteId = {
    id: noteId,
  };
  const res = await fetch("http://localhost:4000/movie/delete", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(objMovieId),
  });
  const data = await res.json();
  return data;
};
