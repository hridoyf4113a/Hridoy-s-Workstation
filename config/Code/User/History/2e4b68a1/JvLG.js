import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  posts: [
    {
        type : mongoose.Schema.Types.ObjectId,
        ref : Post
    }
  ],
});

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
