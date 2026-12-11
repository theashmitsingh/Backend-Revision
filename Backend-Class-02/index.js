import express from 'express';
import "dotenv/config";
import todoRoutes from './routes/todos.js'
import connectDB from './config/database.js';

const PORT = process.env.PORT || 4000;

const app = express();
connectDB();

app.use(express.json());
app.use("/api/v1", todoRoutes);

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});