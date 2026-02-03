import express from "express";
import { aiFoodSearch } from "../controllers/ai.controller.js";

const router = express.Router();

// POST /api/ai/food
router.post("/food", aiFoodSearch);

export default router;
