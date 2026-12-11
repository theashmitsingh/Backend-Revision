import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            minLength: 3,
            maxLength: 50
        },
        description: {
            type: String,
            required: true,
            minLength: 5,
            maxLength: 500,
        },
        likes: {
            type: String,
            required: true,
            default: false
        },
        created_at: {
            type: Date,
            required: true,
            default: Date.now()
        },
        updated_at: {
            type: Date,
            required: true,
            default: Date.now()
        }
    }
)

export default mongoose.model("Blog", blogSchema);