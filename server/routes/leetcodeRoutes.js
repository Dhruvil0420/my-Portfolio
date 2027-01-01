import { Router } from "express";
import { getLeetCodeStats } from "../controllers/leetcodeController.js";

const router = Router();

router.get("/", getLeetCodeStats);

export default router;
