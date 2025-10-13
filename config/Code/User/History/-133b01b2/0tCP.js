import express from "express";
import http from "http";
import cors from "cors";
import database from "./database/connection.js";
import Note from "./database/notesModel.js";

database();

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// create
app.post("/note/create", async (req, res) => {
  const { title, desc } = req.body;
  const note = await Note.create({
    title,
    desc,
  });
  res.status(201).send(note);
});

//read all
app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.status(200).send(notes);
});

//read one
app.get("/note/:id", async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id });
  res.status(200).send(note);
});

//update one
app.put("/note/update/:id", async (req, res) => {
  const { title, desc } = req.body;
  const updatedOne = await Note.findOneAndUpdate(
    { _id: req.params.id },
    { title, desc },
    { new: true }
  );
  res.status(200).send(updatedOne);
});

//delete one
app.delete("/note/delete/:id", async (req, res) => {
  const deletedOne = await Note.findOneAndDelete({ _id: req.params.id });
  res.status(200).send(deletedOne);
});

const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
