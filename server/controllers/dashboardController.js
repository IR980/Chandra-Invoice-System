import Invoice from "../models/Invoice.js";
import Customer from "../models/Customer.js";
export const getDashboardStats = async (req, res) => {
  try {
    const invoices = await Invoice.find();

    const totalInvoices = invoices.length;

    // total amount/revenue
    // const totalRevenue = invoices.reduce((sum, invoice) => sum + Number(invoice.grandTotal || 0),0);

    // collect amount
    // const collectedAmount = invoices.reduce((sum, invoice) => sum + Number(invoice.amountPaid || 0), 0);

    // pending amount
    // const pendingAmount = invoices.reduce((sum, invoice) => sum + Number(invoice.balanceAmount || 0), 0);

    // Total Revenue
    const totalRevenue = invoices.reduce(
      (sum, invoice) => sum + Number(invoice.grandTotal || 0),
      0,
    );

    // Collected Amount
    const collectedAmount = invoices.reduce((sum, invoice) => {
      if (invoice.paymentStatus === "Paid") {
        return sum + Number(invoice.amountPaid || invoice.grandTotal);
      }

      return sum + Number(invoice.amountPaid || 0);
    }, 0);

    // Pending Amount
    const pendingAmount = invoices.reduce((sum, invoice) => {
      if (invoice.paymentStatus === "Unpaid") {
        return sum + Number(invoice.balanceAmount || invoice.grandTotal);
      }

      if (invoice.paymentStatus === "Partial") {
        return sum + Number(invoice.balanceAmount || 0);
      }

      return sum;
    }, 0);

    // today's collection
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaysCollection = invoices
      .filter((invoice) => {
        if (!invoice.paymentDate) return false;

        const paymentDate = new Date(invoice.paymentDate);
        paymentDate.setHours(0, 0, 0, 0);

        return paymentDate.getTime() === today.getTime();
      })
      .reduce((sum, invoice) => sum + Number(invoice.amountPaid || 0), 0);

    const paidInvoices = invoices.filter(
      (invoice) => invoice.paymentStatus === "Paid",
    ).length;

    const partialInvoices = invoices.filter(
      (invoice) => invoice.paymentStatus === "Partial",
    ).length;

    const unpaidInvoices = invoices.filter(
      (invoice) => invoice.paymentStatus === "Unpaid",
    ).length;

    const recentInvoices = await Invoice.find()
      .populate("customer")
      .sort({ createdAt: -1 })
      .limit(10);

    const totalCustomers = await Customer.countDocuments();

    const monthlyRevenue = [
      { month: "Jan", amount: 0 },
      { month: "Feb", amount: 0 },
      { month: "Mar", amount: 0 },
      { month: "Apr", amount: 0 },
      { month: "May", amount: 0 },
      { month: "Jun", amount: 0 },
      { month: "Jul", amount: 0 },
      { month: "Aug", amount: 0 },
      { month: "Sep", amount: 0 },
      { month: "Oct", amount: 0 },
      { month: "Nov", amount: 0 },
      { month: "Dec", amount: 0 },
    ];

    invoices.forEach((invoice) => {
      const month = new Date(invoice.invoiceDate).getMonth();

      monthlyRevenue[month].amount += Number(invoice.grandTotal || 0);
    });

    res.status(200).json({
      success: true,
      totalInvoices,
      totalRevenue,
      paidInvoices,
      unpaidInvoices,
      partialInvoices,
      totalCustomers,
      collectedAmount,
      pendingAmount,
      todaysCollection,
      monthlyRevenue,
      recentInvoices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
