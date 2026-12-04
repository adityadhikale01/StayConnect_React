import express from "express";

import authMiddleware from "../../middleware/authMiddleware.js";
import { WrapAsync } from "../../utils/WrapAsync.js";
import { getAdminDashboard } from "./adminController.js";
import { verifyAdmin } from "./verifyAdmin.js";

const router = express.Router();
router.get("/", authMiddleware, WrapAsync(verifyAdmin), WrapAsync(getAdminDashboard));

export default router;
