import { Router } from "express";
import {createUsers , getAllusers , getUser } from "../controllers/users.controller.js"

const router = Router();

router.post("/" , createUsers);
router.get("/" , getAllusers);
router.get("/:id" , getUser);

export default router;


// Endpointlar:
// POST /users → yangi user qo‘shish
// GET /users → barcha userlar
// GET /users/:id → bitta user
