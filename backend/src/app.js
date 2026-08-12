import express from "express";

const app = express(); // create an express app

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));


import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

// example route register: http://localhost:4000/api/v1/users/register
// example route login: http://localhost:4000/api/v1/users/login
export { app };

