import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {FaMoneyBillWave,FaSearch,FaWallet,FaUniversity,} from "react-icons/fa";
import { updatePayment, deletePayment } from "../services/paymentService";
import { getPayments } from "../services/paymentService";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  
  // update payment
  const handleUpdatePayment = async () => {
    try {
      await updatePayment(selectedPayment._id, editData);
      toast.success("Payment Updated");
      setShowModal(false);
      loadPayments();
    } catch (error) {
      toast.error("payment failed");
    }
  };

  // delete payment
  const handleDeletePayment = async (id) => {
    if (!window.confirm("Delete this payment?")) {
      return;
    }
    try {
      await deletePayment(id);

      toast.success("Payment Deleted");

      loadPayments();
    } catch (error) {
      console.error(error);

      toast.error("Delete Failed!");
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const { data } = await getPayments();

      setPayments(data.payments || []);
      setFilteredPayments(data.payments || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load payments");
    }
  };

  useEffect(() => {
    const filtered = payments.filter(
      (payment) =>
        payment.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
        payment.customer?.customerName
          ?.toLowerCase()
          .includes(search.toLowerCase()),
    );

    setFilteredPayments(filtered);
  }, [search, payments]);

  const totalCollection = filteredPayments.reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0,
  );

  const cashCollection = filteredPayments
    .filter((p) => p.paymentMode === "Cash")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const upiCollection = filteredPayments
    .filter((p) => p.paymentMode === "UPI")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const bankCollection = filteredPayments
    .filter((p) => p.paymentMode === "Bank Transfer")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  return (
    <div className="">
      {/* Header */}

      <div className="mb-6">
        <h1 className="text-4xl font-bold flex justify-center bg-green-500 p-4">Payment History</h1>

        <p className="text-black mt-2 flex justify-center">Track all received payments</p>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 p-4">
        {/* Total Collection */}

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center">
            <div>
              <p>Total Collection</p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{totalCollection.toLocaleString()}
              </h2>
            </div>

            <FaWallet size={42} />
          </div>
        </div>

        {/* Cash */}

        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center">
            <div>
              <p>Cash Collection</p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{cashCollection.toLocaleString()}
              </h2>
            </div>

            <FaMoneyBillWave size={42} />
          </div>
        </div>

        {/* UPI */}

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center">
            <div>
              <p>UPI Collection</p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{upiCollection.toLocaleString()}
              </h2>
            </div>

            <FaUniversity size={42} />
          </div>
        </div>

        {/* Bank Transfer */}

        <div className="bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center">
            <div>
              <p>Bank Transfer</p>

              <h2 className="text-4xl font-bold mt-2">
                ₹{bankCollection.toLocaleString()}
              </h2>
            </div>

            <FaUniversity size={42} />
          </div>
        </div>
      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-lg p-5 mb-6">
        <div className="relative">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search Invoice Number or Customer Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="text-2xl font-bold">Payment Transactions</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-green-500">
              <tr>
                <th className="p-4 text-left">Date</th>

                <th className="p-4 text-left">Invoice No</th>

                <th className="p-4 text-left">Customer Name</th>

                <th className="p-4 text-left">Amount</th>

                <th className="p-4 text-left">Payment Mode</th>

                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment._id} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-black font-medium">
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4 font-medium text-blue-600">
                      {payment.invoiceNumber}
                    </td>

                    <td className="p-4 text-black font-medium">{payment.customer?.customerName}</td>

                    <td className="p-4 font-bold text-green-600">
                      ₹{Number(payment.amount).toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          payment.paymentMode === "Cash"
                            ? "bg-orange-100 text-orange-700 border border-orange-300"
                            : payment.paymentMode === "UPI"
                              ? "bg-green-100 text-green-700 border border-green-300"
                              : payment.paymentMode === "Bank Transfer"
                                ? "bg-purple-100 text-purple-700 border border-purple-300"
                                : "bg-blue-100 text-blue-700 border border-blue-300"
                        }`}
                      >
                        {payment.paymentMode}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDeletePayment(payment._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500">
                    No Payments Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
