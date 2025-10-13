import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  posts: [
    
  ],
});

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
