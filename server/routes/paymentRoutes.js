import express from "express";

import { getInvoicePayments, getPayments, recordPayment,deletePayment } from "../controllers/paymentController.js";

const router = express.Router();

router.get("/",getPayments);

router.get("/invoice/:invoiceId",getInvoicePayments);

router.put("/:id", recordPayment);

router.route("/:id").delete(deletePayment);

export default router;
