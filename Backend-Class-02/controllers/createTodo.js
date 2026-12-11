import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
    try {
        const {title, description} = req.body;
        const response = await Todo.create({title, description});

        return res.status(200).json({
            success: true,
            data: response,
            message: "Entry created successfully"
        });
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}