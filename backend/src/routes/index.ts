import { Router } from "express";
import { adminLogin, adminProfile, getStats, getUsers, listHistory } from "../controllers/adminController.js";
import { createPrediction, getHealth } from "../controllers/predictController.js";
import { requireAdmin } from "../middleware/adminAuth.js";

export const router = Router();

router.get("/health", getHealth);
router.post("/predict", createPrediction);

router.post("/admin/login", adminLogin);
router.get("/admin/profile", requireAdmin, adminProfile);
router.get("/admin/users", requireAdmin, getUsers);
router.get("/admin/history", requireAdmin, listHistory);
router.get("/admin/stats", requireAdmin, getStats);
