import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} from "../controllers/invoiceController.js";
import { getNextInvoiceNumber } from "../controllers/invoiceController.js";
import authMiddleware from "../middleware/authMiddleware.js";
// import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.use(authMiddleware);

router.route("/").post(createInvoice).get(getInvoices);

router.get("/next-number", getNextInvoiceNumber);

router.get("/", getInvoices);

router
  .route("/:id")
  .get(getInvoiceById)
  .put(updateInvoice)
  .delete(deleteInvoice);

export default router;
