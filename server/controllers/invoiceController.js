import Invoice from "../models/Invoice.js";
import generateInvoiceNumber from "../utils/generateInvoiceNumber.js";
import Customer from "../models/Customer.js";
import createNotification from "../utils/createNotification.js";

//  Create Invoice
export const createInvoice = async (req, res) => {
  try {
    const {
      customer,
      invoiceDate,
      dueDate,

      driverName,
      driverMobile,
      vehicleNumber,
      transportName,

      fromAddress,
      toAddress,

      dispatchDate,
      deliveryDate,

      ewayBillNo,
      lrNumber,

      remarks,

      products,

      cgstRate = 0,
      sgstRate = 0,
      igstRate = 0,

      discount = 0,
      transportCharges = 0,
      loadingCharges = 0,
      otherCharges = 0,

      paymentStatus = "Unpaid",
      notes = "",
      termsAndConditions = [],
    } = req.body;

    if (!customer || !products || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Customer and products are required",
      });
    }

    // Calculate Product Amounts
    const updatedProducts = products.map((item, index) => {
      const weight = Number(item.weight) || 0;

      const rate = Number(item.ratePerKg) || 0;

      const amount = weight * rate;

      return {
        srNo: index + 1,
        productType: item.productType,
        caret: Number(item.caret) || 0,
        weight,
        ratePerKg: rate,
        amount,
      };
    });

    // Subtotal
    const subtotal = updatedProducts.reduce(
      (sum, item) => sum + item.amount,
      0,
    );

    // GST
    const cgstAmount = subtotal * (Number(cgstRate) / 100);

    const sgstAmount = subtotal * (Number(sgstRate) / 100);

    const igstAmount = subtotal * (Number(igstRate) / 100);

    const gstAmount = cgstAmount + sgstAmount + igstAmount;

    // Grand Total
    const grandTotal =
      subtotal +
      gstAmount +
      Number(transportCharges) +
      Number(loadingCharges) +
      Number(otherCharges) -
      Number(discount);

    // Invoice Number
    // const invoiceNumber = await generateInvoiceNumber();
    let invoiceNumber;
    let exists = true;

    while (exists) {
      invoiceNumber = await generateInvoiceNumber();

      exists = await Invoice.exists({
        invoiceNumber,
      });
    }

    const invoice = await Invoice.create({
      invoiceNumber,

      customer,
      invoiceDate,
      dueDate,

      // Transport Details
      driverName,
      driverMobile,
      vehicleNumber,
      transportName,

      fromAddress,
      toAddress,

      dispatchDate,
      deliveryDate,

      ewayBillNo,
      lrNumber,

      remarks,

      products: updatedProducts,

      subtotal,

      cgstRate,
      sgstRate,
      igstRate,

      cgstAmount,
      sgstAmount,
      igstAmount,

      gstAmount,

      discount,
      transportCharges,
      loadingCharges,
      otherCharges,

      grandTotal,

      amountPaid: 0,
      balanceAmount: grandTotal,

      paymentStatus,

      notes,
      termsAndConditions,
    });

    // Create Notification
    await createNotification("Invoice Created", `invoice ${invoice.invoiceNumber} create successfully`,"invoice");
    
    res.status(201).json({
      success: true,
      message: "Invoice created successfully",
      invoice,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//  Get All Invoices

export const getInvoices = async (req, res) => {
  try {
    const { search, customer, paymentStatus, from, to } = req.query;

    // pagination
    const page = Number(req.query.page) || 1;
    const limit = 10;

    // Load all invoices
    let invoices = await Invoice.find()
      .populate("customer")
      .sort({ createdAt: -1 });

    // Search
    if (search) {
      invoices = invoices.filter(
        (invoice) =>
          invoice.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
          invoice.customer?.customerName
            ?.toLowerCase()
            .includes(search.toLowerCase()),
      );
    }

    // Customer Filter
    if (customer) {
      invoices = invoices.filter(
        (invoice) => invoice.customer?._id.toString() === customer,
      );
    }

    // Payment Status Filter
    if (paymentStatus) {
      invoices = invoices.filter(
        (invoice) => invoice.paymentStatus === paymentStatus,
      );
    }

    // Date Range Filter
    if (from && to) {
      const fromDate = new Date(from);
      const toDate = new Date(to);

      toDate.setHours(23, 59, 59, 999);

      invoices = invoices.filter((invoice) => {
        const invoiceDate = new Date(invoice.invoiceDate);

        return invoiceDate >= fromDate && invoiceDate <= toDate;
      });
    }

    // NOW calculate totals after filtering
    const total = invoices.length;

    // NOW paginate filtered data
    const paginatedInvoices = invoices.slice((page - 1) * limit, page * limit);

    res.status(200).json({
      success: true,
      count: invoices.length,
      invoices: paginatedInvoices,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//  Get Single Invoice

export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate("customer");

    if (!invoice) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    res.status(200).json({
      success: true,
      invoice,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**

* Update Invoice
  */
// export const updateInvoice = async (req, res) => {
//   try {
//     const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });

//     if (!invoice) {
//       return res.status(404).json({
//         success: false,
//         message: "Invoice not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Invoice updated successfully",
//       invoice,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const updateInvoice = async (req, res) => {
  try {
    const {
      invoiceDate,
      dueDate,

      products = [],

      cgstRate = 0,
      sgstRate = 0,
      igstRate = 0,

      discount = 0,
      transportCharges = 0,
      loadingCharges = 0,
      otherCharges = 0,

      notes = "",
      termsAndConditions = [],
    } = req.body;

    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    // Recalculate Product Amounts
    const updatedProducts = products.map((item, index) => {
      const weight = Number(item.weight) || 0;

      const rate = Number(item.ratePerKg) || 0;

      const amount = weight * rate;

      return {
        srNo: index + 1,

        productType: item.productType,

        caret: Number(item.caret) || 0,

        weight,

        ratePerKg: rate,

        amount,
      };
    });

    // Subtotal
    const subtotal = updatedProducts.reduce(
      (sum, item) => sum + item.amount,
      0,
    );

    // GST Calculations
    const cgstAmount = subtotal * (Number(cgstRate) / 100);

    const sgstAmount = subtotal * (Number(sgstRate) / 100);

    const igstAmount = subtotal * (Number(igstRate) / 100);

    const gstAmount = cgstAmount + sgstAmount + igstAmount;

    // Grand Total
    const grandTotal =
      subtotal +
      gstAmount +
      Number(transportCharges) +
      Number(loadingCharges) +
      Number(otherCharges) -
      Number(discount);

    // Update Invoice Fields
    invoice.invoiceDate = invoiceDate;

    invoice.dueDate = dueDate;

    invoice.products = updatedProducts;

    invoice.subtotal = subtotal;

    invoice.cgstRate = Number(cgstRate);

    invoice.sgstRate = Number(sgstRate);

    invoice.igstRate = Number(igstRate);

    invoice.cgstAmount = cgstAmount;

    invoice.sgstAmount = sgstAmount;

    invoice.igstAmount = igstAmount;

    invoice.gstAmount = gstAmount;

    invoice.discount = Number(discount);

    invoice.transportCharges = Number(transportCharges);

    invoice.loadingCharges = Number(loadingCharges);

    invoice.otherCharges = Number(otherCharges);

    invoice.grandTotal = grandTotal;

    // Update Balance
    invoice.balanceAmount = grandTotal - (invoice.amountPaid || 0);

    // Notes
    invoice.notes = notes;

    // Terms & Conditions
    invoice.termsAndConditions = termsAndConditions;

    await invoice.save();

    const updatedInvoice = await Invoice.findById(invoice._id).populate(
      "customer",
    );

    res.status(200).json({
      success: true,
      message: "Invoice updated successfully",
      invoice: updatedInvoice,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**

* Delete Invoice
  */
export const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    await invoice.deleteOne();

    res.status(200).json({
      success: true,
      message: "Invoice deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
export const getNextInvoiceNumber = async (req, res) => {
  try {
    const invoiceNumber = await generateInvoiceNumber();

    res.status(200).json({
      success: true,
      invoiceNumber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
