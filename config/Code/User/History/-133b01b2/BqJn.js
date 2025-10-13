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

app.post("/note/create", async (req, res) => {
  const { title, desc } = req.body;
  await Note.create({
    title,
    desc
  });
  
});

const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
