import Todo from "../models/Todo.js";

export const getAllTodo = async (req, res) => {
    try {
        const todos = await Todo.find({});

        return res.status(200).json({
            success: true,
            data: todos,
            message: "Data fetched successfully"
        });
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

export const getTodoById = async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await Todo.findById({_id: id});

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: todo,
            message: `Todo ${id} fetched successfully`
        });
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}