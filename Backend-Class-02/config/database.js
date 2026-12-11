import mongoose from "mongoose";
import "dotenv/config";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Database connection error:", error);
    }
}

export default connectDB;
