import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";
import createNotification from "../utils/createNotification.js";
import Customer from "../models/Customer.js";

export const recordPayment = async (req, res) => {
  try {
    const { amount, paymentMode, notes } = req.body;

    const invoice = await Invoice.findById(req.params.id).populate("customer");

    if (!invoice) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    await Payment.create({
      invoice: invoice._id,
      customer: invoice.customer,
      invoiceNumber: invoice.invoiceNumber,
      amount,
      paymentMode,
      notes,
    });

    // Notification bell
    const customer = await Customer.findById(invoice.customer);
    await createNotification("payment received",`₹${amount} received from ${invoice.customer.customerName}
       for Invoice ${invoice.invoiceNumber}`, "payment"
    );

    invoice.amountPaid += Number(amount);

    invoice.balanceAmount = invoice.grandTotal - invoice.amountPaid;

    if (invoice.amountPaid === 0) {
      invoice.paymentStatus = "Unpaid";
    } else if (invoice.balanceAmount <= 0) {
      invoice.paymentStatus = "Paid";

      invoice.balanceAmount = 0;
    } else {
      invoice.paymentStatus = "Partial";
    }

    await invoice.save();

    res.status(200).json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("customer")
      .populate("invoice")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Payments By Invoice

export const getInvoicePayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      invoice: req.params.invoiceId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// update the payments
// export const updatePayment = async (req, res) => {
//   try {
//     const { amount, paymentMode, notes } = req.body;

//     const payment = await Payment.findById(req.params.id);

//     if (!payment) {
//       return res.status(404).json({
//         success: false,
//         message: "Payment not found",
//       });
//     }

//     const invoice = await Invoice.findById(payment.invoice);

//     // Remove old payment amount
//     invoice.amountPaid -= payment.amount;

//     // Add new amount
//     invoice.amountPaid += Number(amount);

//     invoice.balanceAmount = invoice.grandTotal - invoice.amountPaid;

//     if (invoice.amountPaid <= 0) {
//       invoice.paymentStatus = "Unpaid";
//     } else if (invoice.balanceAmount <= 0) {
//       invoice.paymentStatus = "Paid";

//       invoice.balanceAmount = 0;
//     } else {
//       invoice.paymentStatus = "Partial";
//     }

//     payment.amount = amount;
//     payment.paymentMode = paymentMode;
//     payment.notes = notes;

//     await payment.save();
//     await invoice.save();

//     res.status(200).json({
//       success: true,
//       payment,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// delete payments
export const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    const invoice = await Invoice.findById(payment.invoice);

    if (invoice) {
      invoice.amountPaid = Math.max(0, invoice.amountPaid - payment.amount);

      invoice.balanceAmount = invoice.grandTotal - invoice.amountPaid;

      if (invoice.amountPaid <= 0) {
        invoice.paymentStatus = "Unpaid";
      } else if (invoice.balanceAmount <= 0) {
        invoice.paymentStatus = "Paid";
      } else {
        invoice.paymentStatus = "Partial";
      }

      await invoice.save();
    }

    await payment.deleteOne();

    res.status(200).json({
      success: true,
      message: "Payment deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
