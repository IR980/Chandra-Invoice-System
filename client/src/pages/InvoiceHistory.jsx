import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { recordPayment } from "../services/paymentService";
import { getInvoices, deleteInvoice } from "../services/invoiceService";
import { getCustomers } from "../services/customerService";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNotification } from "../context/NotificationContext";


const InvoiceHistory = () => {
  const [invoices, setInvoices] = useState([]);

  const [search, setSearch] = useState("");

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [totalRecords, setTotalRecords] = useState(0);

  const [paymentData, setPaymentData] = useState({amount: "",paymentMode: "UPI",});
  const {loadNotifications} = useNotification();
  
  const [filters, setFilters] = useState({
    search: "",
    customer: "",
    paymentStatus: "",
    fromDate: "",
    toDate: "",
  });

  const [customers, setCustomers] = useState([]);

  const loadCustomers = async () => {
    try {
      const { data } = await getCustomers();

      setCustomers(data.customers || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load customers");
    }
  };

  const loadInvoices = async () => {
    try {
      const { data } = await getInvoices({
        page,
        search: filters.search,
        customer: filters.customer,
        paymentStatus: filters.paymentStatus,
        from: filters.fromDate,
        to: filters.toDate,
      });

      setInvoices(data.invoices);

      setPages(data.pages);

      setTotalRecords(data.total);
    } catch (error) {
      console.error(error);

      toast.error("Failed to load invoices");
    }
  };

  const openPaymentModal = (invoice) => {
    setSelectedInvoice(invoice);
    setShowPaymentModal(true);
  };

  

  useEffect(() => {
    loadInvoices();
    loadCustomers();
  }, [filters, page]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete invoice?")) return;

    try {
      await deleteInvoice(id);

      toast.success("Invoice deleted");

      loadInvoices();
    } catch {
      toast.error("Delete failed");
    }
  };

  // handle payment
  const handlePayment = async () => {
    try {
      if (!paymentData.amount) {
        return toast.error("Enter payment amount");
      }

      await recordPayment(selectedInvoice._id, paymentData);
      await loadNotifications();

      toast.success("Payment recorded successfully");

      setShowPaymentModal(false);

      setSelectedInvoice(null);

      setPaymentData({amount: "",paymentMode: "UPI",});

      loadInvoices();
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Payment failed");
    }
  };

  // handle export csv file
  const exportCSV = () => {
    const headers = [
      "Invoice Number",
      "Customer",
      "Invoice Date",
      "Grand Total",
      "Amount Paid",
      "Balance Amount",
      "Payment Status",
    ];

    const rows = invoices.map((invoice) => [
      invoice.invoiceNumber,
      invoice.customer?.customerName || "",
      new Date(invoice.invoiceDate).toLocaleDateString(),
      invoice.grandTotal,
      invoice.amountPaid || 0,
      invoice.balanceAmount || 0,
      invoice.paymentStatus,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "invoice-report.csv");

    toast.success("CSV Exported Successfully");
  };

  // handle excel .xlxs
  const exportExcel = () => {
    const data = invoices.map((invoice) => ({
      InvoiceNumber: invoice.invoiceNumber,
      Customer: invoice.customer?.customerName || "",
      Date: new Date(invoice.invoiceDate).toLocaleDateString(),
      GrandTotal: invoice.grandTotal,
      AmountPaid: invoice.amountPaid || 0,
      BalanceAmount: invoice.balanceAmount || 0,
      PaymentStatus: invoice.paymentStatus,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Invoices");

    const excelBuffer = XLSX.write(workbook, {bookType: "xlsx",type: "array",});

    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob,`Invoice_Report_${new Date().toISOString().split("T")[0]}.xlsx`,);

    toast.success("Excel Exported Successfully");
  };

  // handle pdf
  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text("Chandra Enterprises", 14, 15);

    doc.setFontSize(14);

    doc.text("Invoice Report", 14, 25);

    autoTable(doc, {
      startY: 35,

      head: [
        [
          "Invoice No",
          "Customer",
          "Date",
          "Amount",
          "Paid",
          "Balance",
          "Status",
        ],
      ],

      body: invoices.map((invoice) => [
        invoice.invoiceNumber,

        invoice.customer?.customerName || "",

        new Date(invoice.invoiceDate).toLocaleDateString(),

        invoice.grandTotal,

        invoice.amountPaid || 0,

        invoice.balanceAmount || 0,

        invoice.paymentStatus,
      ]),
    });

    doc.save(`Invoice_Report_${new Date().toISOString().split("T")[0]}.pdf`);

    toast.success("PDF Exported Successfully");
  };

  return (
    <div className="">
      <div className="bg-orange-500 rounded-xl shadow-lg mb-2 ">
        <div className="flex justify-around items-center mb-4 ">
          <h2 className="text-2xl font-bold text-black-800">Filter Invoices</h2>

          <button
            onClick={() =>
              setFilters({
                search: "",
                customer: "",
                paymentStatus: "",
                fromDate: "",
                toDate: "",
              })
            }
            className="bg-yellow-200 cursor-pointer text-black px-4 py-2 mt-3 rounded-lg">
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Invoice No / Customer"
            value={filters.search}
            onChange={(e) =>
              setFilters({
                ...filters,
                search: e.target.value,
              })
            }
            className="border p-3 rounded-lg mb-4 ml-4"
          />

          {/* Customer */}
          <select
            value={filters.customer}
            onChange={(e) =>
              setFilters({
                ...filters,
                customer: e.target.value,
              })
            }
            className="border p-3 rounded-lg mb-4">

            <option value="">All Customers</option>

            {customers.map((customer) => (
              <option key={customer._id} value={customer._id}>
                {customer.customerName}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={filters.paymentStatus}
            onChange={(e) =>
              setFilters({
                ...filters,
                paymentStatus: e.target.value,
              })
            }
            className="border p-3 rounded-lg mb-4"
          >
            <option value="">All Status</option>

            <option value="Paid">Paid</option>

            <option value="Partial">Partial</option>

            <option value="Unpaid">Unpaid</option>
          </select>

          {/* From Date */}
          <input
            type="date"
            value={filters.fromDate}
            onChange={(e) =>
              setFilters({
                ...filters,
                fromDate: e.target.value,
              })
            }
            className="border p-3 rounded-lg mb-4"
          />

          {/* To Date */}
          <input
            type="date"
            value={filters.toDate}
            onChange={(e) =>
              setFilters({
                ...filters,
                toDate: e.target.value,
              })
            }
            className="border p-3 rounded-lg mb-4 mr-4"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-1">
        <h1 className="text-3xl font-bold mb-2 mt-10 p-4 bg-green-400 flex justify-center">Invoice History</h1>

        <div className="overflow-x-auto">
          <div className="flex gap-3 mb-5 mt-4">
            <button
              onClick={exportCSV}
              className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
              Export CSV
            </button>

            <button
              onClick={exportExcel}
              className="bg-green-600 text-white px-4 py-2 rounded cursor-pointer">
              Export Excel
            </button>

            <button
              onClick={exportPDF}
              className="bg-red-600 text-white px-4 py-2 rounded cursor-pointer">
              Export PDF
            </button>
          </div>

          <table className="w-full border">
            <thead className="bg-green-400">
              <tr>
                <th className="p-3 border">Invoice No</th>

                <th className="p-3 border">Customer</th>

                <th className="p-3 border">Date</th>

                <th className="p-3 border">Amount</th>

                <th className="p-3 border">Status</th>

                <th className="p-3 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice._id}>
                  <td className="border p-3">{invoice.invoiceNumber}</td>

                  <td className="border p-3">
                    {invoice.customer?.customerName}
                  </td>

                  <td className="border p-3">
                    {new Date(invoice.invoiceDate).toLocaleDateString()}
                  </td>

                  <td className="border p-3">₹{invoice.grandTotal}</td>

                  <td className="border p-3">
                    <span
                      className={
                        invoice.paymentStatus === "Paid"
                          ? "bg-green-400 text-black-900 px-3 py-1 rounded-full text-sm"
                          : invoice.paymentStatus === "Partial"
                            ? "bg-yellow-400 text-black-900 px-3 py-1 rounded-full text-sm"
                            : "bg-red-400 text-black-900 px-3 py-1 rounded-full text-sm"
                      }
                    >
                      {invoice.paymentStatus}
                    </span>
                  </td>

                  <td className="border p-3">
                    <div className="flex justify-between items-center w-full">
                      <Link
                        to={`/invoice/${invoice._id}`}
                        className="bg-green-600 text-black px-3 py-1 rounded">
                        View
                      </Link>

                      <Link
                        to={`/invoice/edit/${invoice._id}`}
                        className="bg-yellow-400 text-black px-3 py-1 rounded">
                        Edit
                      </Link>

                      <button
                        onClick={() => window.print()}
                        className="bg-cyan-400 text-black px-3 py-1 rounded cursor-pointer">
                        Print
                      </button>

                      <button
                        onClick={() => openPaymentModal(invoice)}
                        className="bg-blue-600 text-white cursor-pointer px-3 py-1 rounded">
                        Receive Payment
                      </button>

                      <button
                        onClick={() => handleDelete(invoice._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded cursor-pointer">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bg-gray-50 border rounded-xl p-4 flex justify-between items-center mt-6">
            <div>
              <p className="font-medium text-gray-700">
                Showing {(page - 1) * 10 + 1} -
                {Math.min(page * 10, totalRecords)}
                {" of "}
                {totalRecords} invoices
              </p>
            </div>

            <div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                Page {page} / {pages}
              </span>
            </div>
          </div>

          <div className="flex justify-center items-center gap-3 mt-6">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(pages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`px-4 py-2 rounded ${
                  page === index + 1 ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={page === pages}
              onClick={() => setPage(page + 1)}
              className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* PAYMENT MODAL */}

      {showPaymentModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-5">Receive Payment</h2>

            <div className="space-y-2">
              <p>
                <strong>Invoice:</strong> {selectedInvoice.invoiceNumber}
              </p>

              <p>
                <strong>Total:</strong> ₹{selectedInvoice.grandTotal}
              </p>

              <p>
                <strong>Paid:</strong> ₹{selectedInvoice.amountPaid || 0}
              </p>

              <p>
                <strong>Balance:</strong> ₹
                {selectedInvoice.balanceAmount ?? selectedInvoice.grandTotal}
              </p>
            </div>

            <input
              type="number"
              placeholder="Payment Amount"
              value={paymentData.amount}
              onChange={(e) =>
                setPaymentData({
                  ...paymentData,
                  amount: e.target.value,
                })
              }
              className="border p-3 rounded w-full mt-4"
            />

            <select
              value={paymentData.paymentMode}
              onChange={(e) =>
                setPaymentData({
                  ...paymentData,
                  paymentMode: e.target.value,
                })
              }
              className="border p-3 rounded w-full mt-4"
            >
              <option value="UPI">UPI</option>

              <option value="Cash">Cash</option>

              <option value="Bank Transfer">Bank Transfer</option>

              {/* <option value="Cheque">Cheque</option> */}
            </select>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handlePayment}
                className="bg-blue-600 text-white px-5 py-2 rounded flex-1"
              >
                Save Payment
              </button>

              <button
                onClick={() => {
                  setShowPaymentModal(false);

                  setSelectedInvoice(null);

                  setPaymentData({
                    amount: "",
                    paymentMode: "UPI",
                  });
                }}
                className="bg-gray-500 text-white px-5 py-2 rounded flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceHistory;
