import { Router } from "express";
import { getFeeds, createFeed } from "../controller/feedController.js";

const router = Router();

router.get("/feed", getFeeds);
router.post("/feed", createFeed);

export default router;
