import express from "express";
import { listPayouts, requestPayout } from "../controllers/payout.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, listPayouts);
router.post("/", requireAuth, requestPayout);

export default router;
