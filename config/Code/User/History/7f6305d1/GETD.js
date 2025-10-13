import mongoose from "mongoose";

const database = async ()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/apnadatabase");
        console.log("database connected");
    } catch (error) {
        console.log(error); 
    }
}

export default database;