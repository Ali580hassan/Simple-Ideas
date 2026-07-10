import express from "express";
import { getIdeas, createIdea } from "../controllers/ideaControllers.js";
import { upload } from "../middleware/upload.js";
const router = express.Router();

router.get("/", getIdeas);
router.post("/", upload.single("image"), createIdea);

export default router;
