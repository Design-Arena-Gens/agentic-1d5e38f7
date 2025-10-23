import express from "express";
import { listCommissions } from "../controllers/commission.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, listCommissions);

export default router;
