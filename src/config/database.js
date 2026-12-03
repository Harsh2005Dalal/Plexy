import mongoose from "mongoose";

async function connectToDB(){
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Mongo DB");
}

export default connectToDB;