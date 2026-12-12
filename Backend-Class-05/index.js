import 'dotenv/config'
import express from 'express';
import morgan from 'morgan';
import connectDB from './config/database.js';
import authRouter from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT;
connectDB();

app.use(express.json());
app.use(morgan("dev"));
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})