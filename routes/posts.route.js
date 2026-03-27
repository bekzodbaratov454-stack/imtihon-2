import { Router } from "express";
import {createPosts , getAllPosts , getPost, updatePosts , deletePosts } from "../controllers/posts.controller.js"

const router = Router();

router.post("/" , createPosts);
router.get("/" , getAllPosts);
router.get("/:id" , getPost);
router.put("/:id" , updatePosts);
router.delete("/:id" , deletePosts);

export default router;




// Endpointlar:
// POST /posts
// GET /posts
// GET /posts/:id
// PUT /posts/:id
// DELETE /posts/:id