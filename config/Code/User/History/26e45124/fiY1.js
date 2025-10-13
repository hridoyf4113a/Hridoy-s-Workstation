import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: String,
  desc: String,
});

const Note = mongoose.model("Note", noteSchema);
export default Note;
