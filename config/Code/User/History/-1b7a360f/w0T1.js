import express from "express";
import http from "http";
import cors from "cors";
import database from "./database/connection.js";
import { User } from "./database/userModel.js";
import { Post } from "./database/postSchema.js";

database();

const app = express();
const port = 4000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/user/create", async (req, res) => {
  const user = await User.create({
    username: "Hridoy Ahmed",
    email: "hridoyahamad42@gmail.com",
    post: 
  });
  res.send(user);
});

app.get("post/create", async (req, res) => {
  const post = await Post.create({
    title: "Nirvana",
    postData: "Somethin's in the way!",
  });
  User;
});

const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
