import express from 'express'
import mongoose from 'mongoose';
const app = express();

app.use(express.json());
mongoose.connect("mongodb://localhost:27017/Database-01").then(() => {
    console.log("MongoDB Connection Successful");
}).catch((error) => {
    console.log("MongoDB connection error: ", error);
});


app.get("/", (req, res) => {
    res.send("Server is running!");
})

app.get("/about", (req, res) => {
    res.send("About page");
})

app.post("/api/cars", (req, res) => {
    const {name, brand} = req.body;

    console.log("Name: ", name);
    console.log("Brand: ", brand);

    res.send("Car Submitted Successfully");
})

app.listen(3000, () => {
    console.log(`Server started at port 3000`);
});
