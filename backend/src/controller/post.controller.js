import { Post } from "../models/post.model.js";

//Create a post
const createPost = async (req, res) => {
    try {
        const { name, description, age } = req.body;

        //basic validation
        if (!name || !description || !age) {
            return res.status(400).json({ error: "All fields are required" });
        }

        //create a post
        const post = await Post.create({
            name,
            description,
            age
        });

        return res.status(201).json({
            success: true,
            message: "Post created successfully",
            post: post
        });
    } catch (error) {
        console.error("Error creating post:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

//Read all post
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            posts: posts
        });
    } catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

//Update post
const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, age } = req.body;

        //basic validation
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "Body is empty" });
        }

        //update a post
        const post = await Post.findByIdAndUpdate(id, {
            name,
            description,
            age
        }, {
            new: true
        });

        return res.status(200).json({
            success: true,
            message: "Post updated successfully",
            post: post
        });
    } catch (error) {
        console.error("Error updating post:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

//Delete post
const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        //checking post exists or not
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ error: "Post not found" });
        }

        //delete a post
        await Post.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Post deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting post:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export { createPost, getPosts, updatePost, deletePost };