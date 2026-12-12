import mongoose from "mongoose";
import config from "./config.js";

const connectDB = async (req, res) => {
    try {
        await mongoose.connect(config.MONGODB_URI);
        console.log("MongoDB is connected successfully");
    } catch (error) {
        console.log("Something went wrong at database connection: ", error);
    }
}

export default connectDB;