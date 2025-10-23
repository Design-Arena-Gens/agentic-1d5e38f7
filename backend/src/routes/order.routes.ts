import express from "express";
import { createOrder, listOrders } from "../controllers/order.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, listOrders);
router.post("/", requireAuth, createOrder);

export default router;
