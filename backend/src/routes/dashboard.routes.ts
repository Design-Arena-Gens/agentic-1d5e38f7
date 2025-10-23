import express from "express";
import { overview } from "../controllers/dashboard.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/overview", requireAuth, overview);

export default router;
