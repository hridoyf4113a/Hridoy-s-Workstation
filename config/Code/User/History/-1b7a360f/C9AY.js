import express from "express";
import http from "http";
import cors from "cors";
import database from "./database/connection.js";
import User from "./database/userModel.js";
import Post from "./database/postModel.js";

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
  const newUser = await User.create({
    username: "Hridoy Ahmed",
    email: "example@gmail.com",
  });

  res.send(newUser);
});

app.get("/post/create", async (req, res) => {
  const newPost = await Post.create({
    title: "Another One",
    postData: "I'm tired of being what you want me to be!",
    user: "68e88363d90d685092c70d60",
  });
  const user = await User.findOne({ _id: "68e88363d90d685092c70d60" });
  console.log(user);
  user.posts.push(newPost._id);
  user.save();
  res.send({ newPost, user });
});

app.get('/posts', async (req,res)=> {
  const user = await User.findOne({_id : '68e88363d90d685092c70d60' });
  const posts = await 
  
})

const server = http.createServer(app);
server.listen(port, () => console.log(`server is running on port ${port}`));
