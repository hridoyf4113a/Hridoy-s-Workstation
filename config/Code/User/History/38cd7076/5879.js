import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  postData: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const Post = mongoose.models.Post ?? mongoose.model("Post", postSchema);

export default Post;
