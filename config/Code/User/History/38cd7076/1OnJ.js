
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  postData: String,
  user : {
    type : mongoose.Schema.Types.ObjectId,
    ref : 'Post'
  } 
})

export default User =
  mongoose.models.User ?? mongoose.model("User", userSchema);
