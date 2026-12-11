import Post from "../models/postModel.js";

export const createPost = async (req, res) => {
    try {
        const {title, body} = req.body;

        const post = new Post ({title, body});
        const savedPost = await post.save();

        return res.status(200).json({
            success: true,
            post: savedPost,
            message: "Post created successfully"
        })
    } catch (error) {
        console.log("Something went wrong: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const getAllPost = async (req, res) => {
    try {
        const posts = await Post.find().populate("comments").exec();

        return res.status(200).json({
            success: true,
            post: posts,
            message: "Post fetched successfully"
        })
    } catch (error) {
        console.log("Something went wrong: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}