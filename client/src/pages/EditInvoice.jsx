// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { FaArrowLeft, FaFileInvoice, FaSave } from "react-icons/fa";
// import toast from "react-hot-toast";

// import { getInvoiceById, updateInvoice } from "../services/invoiceService";

// const EditInvoice = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(true);

//   const [formData, setFormData] = useState({
//     invoiceNumber: "",
//     invoiceDate: "",
//     grandTotal: "",
//   });

//   useEffect(() => {
//     loadInvoice();
//   }, []);

//   const loadInvoice = async () => {
//     try {
//       const { data } = await getInvoiceById(id);

//       setFormData({
//         invoiceNumber: data.invoice.invoiceNumber || "",
//         invoiceDate: data.invoice.invoiceDate?.split("T")[0] || "",
//         grandTotal: data.invoice.grandTotal || "",
//       });
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load invoice");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await updateInvoice(id, formData);

//       toast.success("Invoice updated successfully");

//       navigate("/invoice-history");
//     } catch (error) {
//       console.error(error);
//       toast.error("Update failed");
//     }
//   };

//   const inputClass =
//     "w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition";

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-[70vh]">
//         <div className="h-14 w-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-100 p-6">
//       <div className="max-w-5xl mx-auto">
//         {/* HEADER */}
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-xl p-8 text-white mb-8">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//             <div>
//               <h1 className="text-3xl font-bold flex items-center gap-3">
//                 <FaFileInvoice />
//                 Edit Invoice
//               </h1>

//               <p className="mt-2 text-blue-100">
//                 Update invoice information and save changes
//               </p>
//             </div>

//             <div className="mt-4 md:mt-0">
//               <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
//                 Invoice #{formData.invoiceNumber}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* FORM */}
//         <form onSubmit={handleSubmit}>
//           <div className="grid md:grid-cols-2 gap-6">
//             {/* Invoice Details */}
//             <div className="bg-white rounded-3xl shadow-lg p-6">
//               <h2 className="text-xl font-bold mb-5 text-gray-800">
//                 Invoice Details
//               </h2>

//               <div className="space-y-5">
//                 <div>
//                   <label className="block mb-2 text-sm font-medium text-gray-600">
//                     Invoice Number
//                   </label>

//                   <input
//                     type="text"
//                     value={formData.invoiceNumber}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         invoiceNumber: e.target.value,
//                       })
//                     }
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className="block mb-2 text-sm font-medium text-gray-600">
//                     Invoice Date
//                   </label>

//                   <input
//                     type="date"
//                     value={formData.invoiceDate}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         invoiceDate: e.target.value,
//                       })
//                     }
//                     className={inputClass}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Amount Details */}
//             <div className="bg-white rounded-3xl shadow-lg p-6">
//               <h2 className="text-xl font-bold mb-5 text-gray-800">
//                 Amount Details
//               </h2>

//               <div>
//                 <label className="block mb-2 text-sm font-medium text-gray-600">
//                   Grand Total
//                 </label>

//                 <input
//                   type="number"
//                   value={formData.grandTotal}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       grandTotal: e.target.value,
//                     })
//                   }
//                   className={inputClass}
//                 />
//               </div>

//               <div className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-5">
//                 <p className="text-sm text-gray-500">Current Invoice Value</p>

//                 <h3 className="text-3xl font-bold text-green-600 mt-2">
//                   ₹{formData.grandTotal || 0}
//                 </h3>
//               </div>
//             </div>

//             {/* Summary Card */}
//             <div className="md:col-span-2 bg-white rounded-3xl shadow-lg p-6">
//               <h2 className="text-xl font-bold mb-5 text-gray-800">
//                 Invoice Summary
//               </h2>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div className="bg-blue-50 rounded-2xl p-5">
//                   <p className="text-gray-500 text-sm">Invoice Number</p>

//                   <h3 className="text-xl font-bold text-blue-700 mt-2">
//                     {formData.invoiceNumber}
//                   </h3>
//                 </div>

//                 <div className="bg-purple-50 rounded-2xl p-5">
//                   <p className="text-gray-500 text-sm">Invoice Date</p>

//                   <h3 className="text-xl font-bold text-purple-700 mt-2">
//                     {formData.invoiceDate}
//                   </h3>
//                 </div>

//                 <div className="bg-green-50 rounded-2xl p-5">
//                   <p className="text-gray-500 text-sm">Grand Total</p>

//                   <h3 className="text-xl font-bold text-green-700 mt-2">
//                     ₹{formData.grandTotal || 0}
//                   </h3>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* ACTION BUTTONS */}
//           <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
//             <button
//               type="button"
//               onClick={() => navigate(-1)}
//               className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl font-medium flex items-center justify-center gap-2"
//             >
//               <FaArrowLeft />
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:scale-105 transition text-white rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2"
//             >
//               <FaSave />
//               Update Invoice
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditInvoice;

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FaArrowLeft,
  FaFileInvoice,
  FaSave,
  FaPlus,
  FaTrash,
  FaUser,
} from "react-icons/fa";

import { getInvoiceById, updateInvoice } from "../services/invoiceService";

import { getCustomers, updateCustomer } from "../services/customerService";

const PRODUCTS = [
  { name: "Cavendish Banana" },
  { name: "Raw Banana" },
  { name: "Premium Banana" },
  { name: "Banana Cluster" },
];

const EditInvoice = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [customers, setCustomers] = useState([]);

  const [customerId, setCustomerId] = useState("");

  const [customerData, setCustomerData] = useState({
    customerName: "",
    phone: "",
    address: "",
    gstNumber: "",
    location: "",
  });

  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",

    products: [],

    cgstRate: 0,
    sgstRate: 0,
    igstRate: 0,

    discount: 0,
    transportCharges: 0,
    loadingCharges: 0,
    otherCharges: 0,

    termsAndConditions: [],
  });

  useEffect(() => {
    loadCustomers();
    loadInvoice();
  }, []);

  const loadCustomers = async () => {
    try {
      const { data } = await getCustomers();

      setCustomers(data.customers || []);
    } catch (error) {
      console.error(error);
    }
  };

  const loadInvoice = async () => {
    try {
      const { data } = await getInvoiceById(id);

      const invoice = data.invoice;

      setCustomerId(invoice.customer?._id);

      setCustomerData({
        customerName: invoice.customer?.customerName || "",

        phone: invoice.customer?.phone || "",

        address: invoice.customer?.address || "",

        gstNumber: invoice.customer?.gstNumber || "",

        location: invoice.customer?.location || "",
      });

      setInvoiceData({
        invoiceNumber: invoice.invoiceNumber || "",

        invoiceDate: invoice.invoiceDate?.split("T")[0] || "",

        dueDate: invoice.dueDate?.split("T")[0] || "",

        products: invoice.products || [],

        cgstRate: invoice.cgstRate || 0,

        sgstRate: invoice.sgstRate || 0,

        igstRate: invoice.igstRate || 0,

        discount: invoice.discount || 0,

        transportCharges: invoice.transportCharges || 0,

        loadingCharges: invoice.loadingCharges || 0,

        otherCharges: invoice.otherCharges || 0,

        termsAndConditions: invoice.termsAndConditions || [],
      });
    } catch (error) {
      console.error(error);

      toast.error("Failed to load invoice");
    } finally {
      setLoading(false);
    }
  };

  const addRow = () => {
    setInvoiceData((prev) => ({
      ...prev,

      products: [
        ...prev.products,

        {
          srNo: prev.products.length + 1,

          productType: "",

          caret: "",

          weight: "",

          ratePerKg: "",

          amount: 0,
        },
      ],
    }));
  };

  const removeRow = (index) => {
    const updated = invoiceData.products
      .filter((_, i) => i !== index)
      .map((item, idx) => ({
        ...item,
        srNo: idx + 1,
      }));

    setInvoiceData({
      ...invoiceData,

      products: updated,
    });
  };

  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...invoiceData.products];

    updatedProducts[index][field] = value;

    const weight = Number(updatedProducts[index].weight) || 0;

    const rate = Number(updatedProducts[index].ratePerKg) || 0;

    updatedProducts[index].amount = weight * rate;

    setInvoiceData({
      ...invoiceData,

      products: updatedProducts,
    });
  };

  const subtotal = invoiceData.products.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );

  const cgstAmount = subtotal * (Number(invoiceData.cgstRate) / 100);

  const sgstAmount = subtotal * (Number(invoiceData.sgstRate) / 100);

  const igstAmount = subtotal * (Number(invoiceData.igstRate) / 100);

  const gstAmount = cgstAmount + sgstAmount + igstAmount;

  const grandTotal =
    subtotal +
    gstAmount +
    Number(invoiceData.transportCharges) +
    Number(invoiceData.loadingCharges) +
    Number(invoiceData.otherCharges) -
    Number(invoiceData.discount);

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none";

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="h-14 w-14 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Update Customer
      await updateCustomer(customerId, customerData);

      const payload = {
        invoiceDate: invoiceData.invoiceDate,

        dueDate: invoiceData.dueDate,

        products: invoiceData.products,

        cgstRate: invoiceData.cgstRate,

        sgstRate: invoiceData.sgstRate,

        igstRate: invoiceData.igstRate,

        discount: invoiceData.discount,

        transportCharges: invoiceData.transportCharges,

        loadingCharges: invoiceData.loadingCharges,

        otherCharges: invoiceData.otherCharges,

        termsAndConditions: invoiceData.termsAndConditions,
      };

      await updateInvoice(id, payload);

      toast.success("Invoice Updated Successfully");

      navigate("/invoice-history");
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-3xl p-8 text-white shadow-xl mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <FaFileInvoice />
                Edit Invoice
              </h1>

              <p className="mt-2 text-green-100">
                Update invoice and customer details
              </p>
            </div>

            <div>
              <span className="bg-white/20 px-4 py-2 rounded-full">
                {invoiceData.invoiceNumber}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-6">
            {/* CUSTOMER CARD */}

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FaUser />
                Customer Details
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={customerData.customerName}
                  onChange={(e) =>
                    setCustomerData({
                      ...customerData,
                      customerName: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <input
                  type="text"
                  placeholder="Phone"
                  value={customerData.phone}
                  onChange={(e) =>
                    setCustomerData({
                      ...customerData,
                      phone: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <input
                  type="text"
                  placeholder="GST Number"
                  value={customerData.gstNumber}
                  onChange={(e) =>
                    setCustomerData({
                      ...customerData,
                      gstNumber: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <input
                  type="text"
                  placeholder="Location"
                  value={customerData.location}
                  onChange={(e) =>
                    setCustomerData({
                      ...customerData,
                      location: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <textarea
                  rows="4"
                  placeholder="Address"
                  value={customerData.address}
                  onChange={(e) =>
                    setCustomerData({
                      ...customerData,
                      address: e.target.value,
                    })
                  }
                  className={`${inputClass} md:col-span-2`}
                />
              </div>
            </div>

            {/* INVOICE DETAILS */}

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6">Invoice Details</h2>

              <div className="space-y-4">
                <input
                  type="text"
                  value={invoiceData.invoiceNumber}
                  readOnly
                  className={`${inputClass} bg-gray-100`}
                />

                <input
                  type="date"
                  value={invoiceData.invoiceDate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      invoiceDate: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <input
                  type="date"
                  value={invoiceData.dueDate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      dueDate: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* PRODUCTS TABLE */}

          <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">Banana Items</h2>

              <button
                type="button"
                onClick={addRow}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <FaPlus />
                Add Item
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full overflow-hidden rounded-xl">
                <thead className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                  <tr>
                    <th className="p-3">Sr</th>
                    <th className="p-3">Product</th>
                    <th className="p-3">Caret</th>
                    <th className="p-3">Weight</th>
                    <th className="p-3">Rate/KG</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {invoiceData.products.map((product, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-green-50 transition"
                    >
                      <td className="p-3">{product.srNo}</td>

                      <td className="p-3">
                        <select
                          value={product.productType}
                          onChange={(e) =>
                            handleProductChange(
                              index,
                              "productType",
                              e.target.value,
                            )
                          }
                          className="border rounded-lg p-2 w-full"
                        >
                          <option value="">Select Product</option>

                          {PRODUCTS.map((item) => (
                            <option key={item.name} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="p-3">
                        <input
                          type="number"
                          value={product.caret}
                          onChange={(e) =>
                            handleProductChange(index, "caret", e.target.value)
                          }
                          className="border rounded-lg p-2 w-full"
                        />
                      </td>

                      <td className="p-3">
                        <input
                          type="number"
                          value={product.weight}
                          onChange={(e) =>
                            handleProductChange(index, "weight", e.target.value)
                          }
                          className="border rounded-lg p-2 w-full"
                        />
                      </td>

                      <td className="p-3">
                        <input
                          type="number"
                          value={product.ratePerKg}
                          onChange={(e) =>
                            handleProductChange(
                              index,
                              "ratePerKg",
                              e.target.value,
                            )
                          }
                          className="border rounded-lg p-2 w-full"
                        />
                      </td>

                      <td className="p-3">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                          ₹{product.amount}
                        </span>
                      </td>

                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => removeRow(index)}
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* GST CARD */}

          <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
            <h2 className="text-xl font-bold mb-5">GST Details</h2>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block mb-2">CGST %</label>
                <input
                  type="number"
                  placeholder="CGST %"
                  value={invoiceData.cgstRate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      cgstRate: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block bb-2">SGST %</label>
                <input
                  type="number"
                  placeholder="SGST %"
                  value={invoiceData.sgstRate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      sgstRate: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block bb-2">IGST %</label>
                <input
                  type="number"
                  placeholder="IGST %"
                  value={invoiceData.igstRate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      igstRate: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ADDITIONAL CHARGES */}

          <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
            <h2 className="text-xl font-bold mb-5">Additional Charges</h2>

            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block mb-2 font-medium">Discount</label>
                <input
                  type="number"
                  placeholder="Discount"
                  value={invoiceData.discount}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      discount: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Transport Charges
                </label>
                <input
                  type="number"
                  placeholder="Transport Charges"
                  value={invoiceData.transportCharges}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      transportCharges: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Loading Charges
                </label>
                <input
                  type="number"
                  placeholder="Loading Charges"
                  value={invoiceData.loadingCharges}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      loadingCharges: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Other Charges</label>
                <input
                  type="number"
                  placeholder="Other Charges"
                  value={invoiceData.otherCharges}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      otherCharges: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* TERMS & CONDITIONS */}

          <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">Terms & Conditions</h2>

              <button
                type="button"
                onClick={() =>
                  setInvoiceData({
                    ...invoiceData,
                    termsAndConditions: [...invoiceData.termsAndConditions, ""],
                  })
                }
                className="bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                Add Term
              </button>
            </div>

            {invoiceData.termsAndConditions.map((term, index) => (
              <input
                key={index}
                type="text"
                value={term}
                onChange={(e) => {
                  const updated = [...invoiceData.termsAndConditions];

                  updated[index] = e.target.value;

                  setInvoiceData({
                    ...invoiceData,
                    termsAndConditions: updated,
                  });
                }}
                className={`${inputClass} mb-3`}
              />
            ))}
          </div>

          {/* SUMMARY CARD */}

          <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white rounded-3xl shadow-xl p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4">Invoice Summary</h2>

            <div className="space-y-3">
              <p>
                Subtotal :
                <strong className="float-right">₹{subtotal.toFixed(2)}</strong>
              </p>

              <p>
                GST :
                <strong className="float-right">₹{gstAmount.toFixed(2)}</strong>
              </p>

              <p>
                Discount :
                <strong className="float-right">₹{invoiceData.discount}</strong>
              </p>

              <p>
                Transport :
                <strong className="float-right">
                  ₹{invoiceData.transportCharges}
                </strong>
              </p>

              <p>
                Loading :
                <strong className="float-right">
                  ₹{invoiceData.loadingCharges}
                </strong>
              </p>

              <p>
                Other :
                <strong className="float-right">
                  ₹{invoiceData.otherCharges}
                </strong>
              </p>

              <hr className="border-white/30" />

              <h3 className="text-3xl font-bold">₹{grandTotal.toFixed(2)}</h3>
            </div>
          </div>
          {/* ACTION BUTTONS */}

          <div className="flex flex-col md:flex-row justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="
      bg-gray-500
      hover:bg-gray-600
      text-white
      px-6
      py-3
      rounded-xl
      flex
      items-center
      justify-center
      gap-2
    "
            >
              <FaArrowLeft />
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
      bg-gradient-to-r
      from-green-600
      to-emerald-700
      hover:scale-105
      transition
      text-white
      px-8
      py-3
      rounded-xl
      shadow-lg
      flex
      items-center
      justify-center
      gap-2
    "
            >
              <FaSave />

              {loading ? "Updating..." : "Update Invoice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditInvoice;
