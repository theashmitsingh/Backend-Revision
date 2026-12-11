import Blog from '../models/Blog.js';

export const createBlog = async (req, res) => {
    try {
        const {title, description, likes} = req.body;
        const response = await Blog.create({title, description, likes});

        return res.status(200).json({
            success: true,
            data: response,
            message: "Blog created successfully"
        })
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const getAllBlogs = async (req, res) => {
    try {
        const response = await Blog.find({});

        return res.status(200).json({
            success: true,
            data: response,
            message: "Blogs fetches successfully"
        })
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const getBlogById = async (req, res) => {
    try {
        const id = req.params.id;
        const blog = await Blog.findById({_id: id});

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: blog,
            message: "Blog fetches successfully"
        })
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const updateBlog = async (req, res) => {
    try {
        const id = req.params.id;
        const {title, description, likes} = req.body;

        const blog = await Blog.findByIdAndUpdate(
            {_id: id},
            {title, description, likes, updated_at: Date.now()}
        )

        return res.status(200).json({
            success: true,
            data: blog,
            message: "Blogs updated successfully"
        })
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const deleteBlog = async (req, res) => {
    try {
        const id = req.params.id;
        await Blog.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Blogs deleted successfully"
        })
    } catch (error) {
        console.log("Internal Server Error: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}