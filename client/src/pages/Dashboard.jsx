import { useEffect, useState } from "react";
import {
  FaFileInvoice,
  FaMoneyBillWave,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaPercentage,
  FaWallet,
  FaHourglassHalf,
  FaCalendarDay,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { getDashboardStats } from "../services/dashboardService";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const { data } = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) {
    return (
      <div className="flex justify-center items-center h-screen">
        {" "}
        <h2 className="text-xl font-semibold">Loading Dashboard... </h2>{" "}
      </div>
    );
  }

  const chartData = stats.monthlyRevenue || [];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Dashboard Analytics</h1>

      {/* KPI CARDS */}

      <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-green-100">Total Revenue</p>

              <h2 className="text-4xl font-bold mt-2">₹{stats.totalRevenue}</h2>
            </div>

            <FaMoneyBillWave size={40} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-blue-100">Total Invoices</p>

              <h2 className="text-4xl font-bold mt-2">{stats.totalInvoices}</h2>
            </div>

            <FaFileInvoice size={40} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-purple-100">Total Customers</p>

              <h2 className="text-4xl font-bold mt-2">
                {stats.totalCustomers || 0}
              </h2>
            </div>

            <span className="text-4xl">👥</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-green-100">Paid Invoices</p>

              <h2 className="text-4xl font-bold mt-2">{stats.paidInvoices}</h2>
            </div>

            <FaCheckCircle size={40} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-red-100">Unpaid Invoices</p>

              <h2 className="text-4xl font-bold mt-2">
                {stats.unpaidInvoices}
              </h2>
            </div>

            <FaClock size={40} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-yellow-100">Partial Invoices</p>

              <h2 className="text-4xl font-bold mt-2">
                {stats.partialInvoices}
              </h2>
            </div>

            <FaPercentage size={40} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-green-100">Collected Amount</p>

              <h2 className="text-3xl font-bold mt-2">
                ₹{stats.collectedAmount}
              </h2>
            </div>

            <FaWallet size={38} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-red-100">Pending Amount</p>

              <h2 className="text-3xl font-bold mt-2">
                ₹{stats.pendingAmount}
              </h2>
            </div>

            <FaHourglassHalf size={38} />
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-indigo-100">Today's Collection</p>

              <h2 className="text-3xl font-bold mt-2">
                ₹{stats.todaysCollection}
              </h2>
            </div>

            <FaCalendarDay size={38} />
          </div>
        </div>
      </div>

      {/* CHART */}

      <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-2">Monthly Revenue Analytics</h2>

        <p className="text-gray-500 mb-6">
          Revenue generated from invoices month-wise
        </p>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="amount" fill="#10b981" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* RECENT INVOICES */}

      <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-6">Recent Invoices</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-green-500">
                <th className="p-4 text-left">Invoice No</th>

                <th className="p-4 text-left">Date</th>

                <th className="p-4 text-left">Customer Name</th>

                <th className="p-4 text-left">Amount</th>

                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentInvoices.map((invoice) => (
                <tr key={invoice._id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{invoice.invoiceNumber}</td>

                  <td className="p-4 font-medium">{new Date(invoice.invoiceDate).toLocaleDateString("en-IN")}</td>

                  <td className="p-4 font-medium">{invoice.customer?.customerName}</td>

                  <td className="p-4 font-medium">₹{invoice.grandTotal}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        invoice.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-700"
                          : invoice.paymentStatus === "Partial"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {invoice.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
