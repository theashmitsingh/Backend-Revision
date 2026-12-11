import 'dotenv/config';
import express from 'express';
import connectDB from './config/database.js';
import blogRouter from './routes/blogRoutes.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
connectDB();
app.use("/api/v1", blogRouter);

app.get("/", (req, res) => {
    res.send("Backend is running");
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})