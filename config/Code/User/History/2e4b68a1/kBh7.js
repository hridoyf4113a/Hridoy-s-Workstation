import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  posts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
    },
  ],
});

const User = mongoose.models.User ?? mongoose.model("User", userSchema);

export default userSchema;
