import { Router } from "express";
import { createPost, getPosts, updatePost, deletePost } from "../controller/post.controller.js";

const router = Router();

router.route("/create").post(createPost);
router.route("/all-posts").get(getPosts);
router.route("/update/:id").put(updatePost);
router.route("/delete/:id").delete(deletePost);
export default router;