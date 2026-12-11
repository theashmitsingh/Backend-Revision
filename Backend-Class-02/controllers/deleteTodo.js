import Todo from "../models/Todo.js";

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await Todo.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}