import { Router } from "express";
import {createComments , getCommentsPosts_id , deleteComments} from "../controllers/comments.controller.js"

const router = Router();

router.post("/" , createComments);
router.get("/posts/:id/comments", getCommentsPosts_id);
router.delete("/:id" , deleteComments);


export default router;


// Endpointlar:
// POST /comments
// GET /posts/:id/comments
// DELETE /comments/:id