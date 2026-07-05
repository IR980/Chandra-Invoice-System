import express from "express";
import { sendInvoiceEmail } from "../controllers/emailController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();

router.use(authMiddleware);

router.post("/send/:id",upload.single("invoice"),sendInvoiceEmail);

export default router;
