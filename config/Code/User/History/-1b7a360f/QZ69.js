import express from "express";
import http from "http";
import cors from "cors";
import database from "./database/connection.js";
import Note from "./database/notesModel.js";

database();

const app = express();
const port = 4000;
// create
// app.post("/note/create", async (req, res) => {
//   try {
//     const { title, desc } = req.body;
//     const note = await Note.create({ title, desc });
//     res.status(201).send(note);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while creating note" });
//   }
// });

// // read all
// app.get("/notes", async (req, res) => {
//   try {
//     const notes = await Note.find();
//     res.status(200).send(notes);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while fetching notes" });
//   }
// });

// // read one
// app.get("/note/:id", async (req, res) => {
//   try {
//     const note = await Note.findById(req.params.id);
//     if (!note) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(note);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while fetching note" });
//   }
// });

// // update one
// app.put("/note/update/:id", async (req, res) => {
//   try {
//     const { title, desc } = req.body;
//     const updatedOne = await Note.findByIdAndUpdate(
//       req.params.id,
//       { title, desc },
//       { new: true }
//     );
//     if (!updatedOne) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(updatedOne);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while updating note" });
//   }
// });

// // delete one
// app.delete("/note/delete/:id", async (req, res) => {
//   try {
//     const deletedOne = await Note.findByIdAndDelete(req.params.id);
//     if (!deletedOne) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(deletedOne);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while deleting note" });
//   }
// });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// create
// app.post("/note/create", async (req, res) => {
//   try {
//     const { title, desc } = req.body;
//     const note = await Note.create({ title, desc });
//     res.status(201).send(note);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while creating note" });
//   }
// });

// // read all
// app.get("/notes", async (req, res) => {
//   try {
//     const notes = await Note.find();
//     res.status(200).send(notes);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while fetching notes" });
//   }
// });

// // read one
// app.get("/note/:id", async (req, res) => {
//   try {
//     const note = await Note.findById(req.params.id);
//     if (!note) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(note);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while fetching note" });
//   }
// });

// // update one
// app.put("/note/update/:id", async (req, res) => {
//   try {
//     const { title, desc } = req.body;
//     const updatedOne = await Note.findByIdAndUpdate(
//       req.params.id,
//       { title, desc },
//       { new: true }
//     );
//     if (!updatedOne) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(updatedOne);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while updating note" });
//   }
// });

// // delete one
// app.delete("/note/delete/:id", async (req, res) => {
//   try {
//     const deletedOne = await Note.findByIdAndDelete(req.params.id);
//     if (!deletedOne) return res.status(404).send({ msg: "Note not found" });
//     res.status(200).send(deletedOne);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ msg: "Server error while deleting note" });
//   }
// });


const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
