import Todo from "../models/Todo.js";

export const updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const { title, description } = req.body;

        const todo = await Todo.findByIdAndUpdate(
            { _id: id },
            { title, description, updated_at: Date.now() }
        );

        return res.status(200).json({
            success: true,
            data: todo,
            message: "Todo updated successfully"
        });
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}