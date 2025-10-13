import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  postData: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export const Post = mongoose.models.Post ?? mongoose.model("Post", postSchema);
