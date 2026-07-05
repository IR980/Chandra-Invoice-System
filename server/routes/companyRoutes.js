import express from "express";

import {createCompany,getCompany,updateCompany,} from "../controllers/companyController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();

router.post("/",authMiddleware,roleMiddleware("admin"),upload.single("logo"),createCompany);

router.get("/",authMiddleware,getCompany);

router.put("/:id",authMiddleware,roleMiddleware("admin"),upload.single("logo"),updateCompany);

export default router;