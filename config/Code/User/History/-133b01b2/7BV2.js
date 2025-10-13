import express from "express";
import http from "http";
import cors from "cors";
import database from "./database/connection.js";
import Movie from "./database/movie.model.js";

database();

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/movie", async (req, res) => {
  const { title, desc } = req.body;
  const creation = await Movie.create({
    title,
    desc,
  });
  const movie = await Movie.findOne({ _id: creation._id });
  res.status(201).send(movie);
});

app.get("/movie/:id", async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findOne({ _id: id });
  res.send(movie);
});

app.get("/movies", async (req, res) => {
  const movies = await Movie.find();
  res.status(200).send(movies);
});

app.delete("/movie/delete", async (req, res) => {
  const { id } = req.body;
  const deleted = await Movie.findOneAndDelete({ _id: id });
  res.status(200).send(deleted);
});

const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
