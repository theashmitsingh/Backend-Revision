import "dotenv/config";
import express from 'express';
import connectDB from "./config/database.js";
import blogRoutes from './routes/blogRoutes.js';

const PORT = process.env.PORT || 4000;
const app = express();
connectDB();

app.use(express.json());
app.use("/api/v1", blogRoutes);

app.get("/", (req, res) => {
    res.send("Server is running");
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})