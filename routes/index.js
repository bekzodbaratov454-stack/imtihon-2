import { Router } from "express";

import usersRouter from "./users.route.js"
import postsRouter from "./posts.route.js"
import commentsRouter from "./comments.route.js"
// import likesRouter from "./likes.route.js"

const apiRouter = Router();

apiRouter.use("/users" , usersRouter);
apiRouter.use("/posts" , postsRouter);
apiRouter.use("/comments" , commentsRouter);
// apiRouter.use("/likes" , likesRouter);

export default apiRouter;
