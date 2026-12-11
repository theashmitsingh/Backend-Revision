import Like from '../models/likeModel.js';
import Post from '../models/postModel.js';

export const likePost = async (req, res) => {
    try {
        const {post, user} = req.body;

        const like = new Like({post, user});
        const savedLike = await like.save();

        const updatedPost = await Post.findByIdAndUpdate(post, {$push: {likes: savedLike._id}}, {new: true}).populate("likes").exec();

        return res.status(200).json({
            success: true,
            post: updatedPost,
            message: "Post liked successfully"
        })
    } catch (error) {
        console.log("Something went wrong: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const unlikePost = async (req, res) => {
    try {
        const {post, like} = req.body;

        const deletedLike = await Like.findOneAndDelete({post: post, _id: like})
        const updatedPost = await Post.findByIdAndUpdate(post, {$pull: {likes: deletedLike._id}}, {new: true})

        return res.status(200).json({
            success: true,
            post: updatedPost,
            message: "Post unliked successfully"
        })
    } catch (error) {
        console.log("Something went wrong: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}