import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import { getCustomers } from "../services/customerService";
import { createInvoice } from "../services/invoiceService";
import InvoicePreview from "../components/invoice/InvoicePreview";
import { useNavigate } from "react-router-dom";
import { getCompany } from "../services/companyService";
import { useNotification } from "../context/NotificationContext";

const PRODUCTS = [
  { name: "Cavendish Banana" },
  { name: "Raw Banana" },
  { name: "Premium Banana" },
  { name: "Banana Cluster" },
];

const Invoices = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [company, setCompany] = useState(null);
  const {loadNotifications} = useNotification();
  const [invoiceData, setInvoiceData] = useState({
    customer: "",
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: "",
    // Transport Details
    driverName: "",
    driverMobile: "",
    vehicleNumber: "",
    transportName: "",

    fromAddress: "",
    toAddress: "",

    dispatchDate: "",
    deliveryDate: "",

    ewayBillNo: "",
    lrNumber: "",

    remarks: "",
    products: [
      {
        srNo: 1,
        productType: "",
        caret: "",
        weight: "",
        ratePerKg: "",
        amount: "",
      },
    ],

    cgstRate: 0,
    sgstRate: 0,
    igstRate: 0,

    discount: 0,
    transportCharges: 0,
    loadingCharges: 0,
    otherCharges: 0,

    paymentStatus: "Unpaid",
  });

  useEffect(() => {
    fetchCustomers();
    fetchCompany();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await getCustomers();

      setCustomers(data.customers || []);
    } catch (error) {
      toast.error("Failed to load customers");
    }
  };
  const fetchCompany = async () => {
    try {
      const { data } = await getCompany();

      setCompany(data);
    } catch (error) {
      toast.error("Failed to load company details");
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
    const updatedProducts = invoiceData.products
      .filter((_, i) => i !== index)
      .map((item, idx) => ({ ...item, srNo: idx + 1 }));

    setInvoiceData({
      ...invoiceData,
      products:
        updatedProducts.length > 0
          ? updatedProducts
          : [
              {
                srNo: 1,
                productType: "",
                caret: "",
                weight: "",
                ratePerKg: "",
                amount: 0,
              },
            ],
    });
  };

  const handleProductChange = (index, field, value) => {
    const updatedProducts = [...invoiceData.products];

    updatedProducts[index][field] = value;

    if (field === "productType") {
      const selectedProduct = PRODUCTS.find((item) => item.name === value);

      updatedProducts[index].ratePerKg = selectedProduct?.rate || 0;
    }

    const weight = Number(updatedProducts[index].weight) || 0;

    const rate = Number(updatedProducts[index].ratePerKg) || 0;

    updatedProducts[index].amount = weight * rate;

    setInvoiceData({ ...invoiceData, products: updatedProducts });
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

  const selectedCustomer =
    customers.find((customer) => customer._id === invoiceData.customer) || null;

  // const previewInvoiceNumber = `CE-${new Date().getFullYear()}-0001`;

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!invoiceData.customer) {
      return toast.error("Select Customer");
    }

    try {
      setLoading(true);

      const payload = {
        ...invoiceData,
        subtotal,
        cgstAmount,
        sgstAmount,
        igstAmount,
        gstAmount,
        grandTotal,
      };

      // update notification
      
      const response = await createInvoice(payload);
      await loadNotifications();
      toast.success("Invoice Created Successfully");

      const invoiceId = response.data.invoice._id;

      navigate(`/invoice/${invoiceId}`);

      setInvoiceData({
        customer: "",
        invoiceDate: new Date().toISOString().split("T")[0],
        dueDate: "",
        // Transport Details
        driverName: "",
        driverMobile: "",
        vehicleNumber: "",
        transportName: "",

        fromAddress: "",
        toAddress: "",

        dispatchDate: "",
        deliveryDate: "",

        ewayBillNo: "",
        lrNumber: "",

        remarks: "",
        products: [
          {
            srNo: 1,
            productType: "",
            caret: "",
            weight: "",
            ratePerKg: "",
            amount: 0,
          },
        ],

        cgstRate: 0,
        sgstRate: 0,
        igstRate: 0,

        discount: 0,
        transportCharges: 0,
        loadingCharges: 0,
        otherCharges: 0,

        paymentStatus: "Unpaid",
      });
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Failed to create invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      {" "}
      <div className="bg-white shadow-xl rounded-xl">
        {" "}
        <h1 className="text-3xl font-bold mb-2 flex justify-center bg-green-500 p-5">Create Invoice </h1>
        <form onSubmit={submitHandler}>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <select
              value={invoiceData.customer}
              onChange={(e) =>
                setInvoiceData({
                  ...invoiceData, 
                  customer: e.target.value,
                })
              }
              className="border p-3 rounded">
              <option value="">Select Customer</option>

              {customers.map((customer) => (
                <option key={customer._id} value={customer._id}>
                  {customer.customerName}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={invoiceData.invoiceDate}
              onChange={(e) =>
                setInvoiceData({
                  ...invoiceData,
                  invoiceDate: e.target.value,
                })
              }
              className="border p-3 rounded"
            />

            {/* <input
              type="date"
              value={invoiceData.dueDate}
              onChange={(e) =>
                setInvoiceData({
                  ...invoiceData,
                  dueDate: e.target.value,
                })
              }
              className="border p-3 rounded"
            /> */}
          </div>

          {/* transport details */}
          <div className="overflow-x-auto">
            <h2 className="text-xl font-semibold mt-2 mb-2">Transport Details</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Driver Name"
                value={invoiceData.driverName}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    driverName: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                type="text"
                placeholder="Driver Mobile"
                value={invoiceData.driverMobile}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    driverMobile: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                type="text"
                placeholder="Vehicle Number"
                value={invoiceData.vehicleNumber}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    vehicleNumber: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                type="text"
                placeholder="Transport Name"
                value={invoiceData.transportName}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    transportName: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />
            </div>

            <h2 className="text-xl font-semibold mt-4 mb-2">Route Details</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <textarea
                placeholder="From Address"
                value={invoiceData.fromAddress}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    fromAddress: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <textarea
                placeholder="To Address"
                value={invoiceData.toAddress}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    toAddress: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />
            </div>

            <h2 className="text-xl font-semibold mt-4 mb-2">Dispatch Details</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label>Dispatch Date</label>

                <input
                  type="date"
                  value={invoiceData.dispatchDate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      dispatchDate: e.target.value,
                    })
                  }
                  className="border p-3 rounded w-full"
                />
              </div>

              <div>
                <label>Delivery Date</label>

                <input
                  type="date"
                  value={invoiceData.deliveryDate}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      deliveryDate: e.target.value,
                    })
                  }
                  className="border p-3 rounded w-full"
                />
              </div>

              {/* <div>
                <label>e-Way Bill Number</label>
                <input
                type="text"
                placeholder="E-Way Bill No"
                value={invoiceData.ewayBillNo}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    ewayBillNo: e.target.value,
                  })
                }
                className="border p-3 rounded w-full"
              />
              </div> */}

              {/* <div>
                <label>Lorry Receipt Number</label>
                <input
                type="text"
                placeholder="LR Number"
                value={invoiceData.lrNumber}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    lrNumber: e.target.value,
                  })
                }
                className="border p-3 rounded w-full"/>
              </div> */}

              
            </div>


            <table className="w-full border mt-8">
              <thead className="bg-green-600">
                <tr>
                  <th>Sr</th>
                  <th>Product</th>
                  <th>Caret</th>
                  <th>Weight</th>
                  <th>Rate/KG</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {invoiceData.products.map((product, index) => (
                  <tr key={index}>
                    <td className="p-2">{product.srNo}</td>

                    <td className="p-2">
                      <select
                        value={product.productType}
                        onChange={(e) =>
                          handleProductChange(
                            index,
                            "productType",
                            e.target.value,
                          )
                        }
                        className="border p-2 rounded w-full"
                      >
                        <option value="">Select Product</option>

                        {PRODUCTS.map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        value={product.caret}
                        onChange={(e) =>
                          handleProductChange(index, "caret", e.target.value)
                        }
                        className="border p-2 rounded w-full"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        value={product.weight}
                        onChange={(e) =>
                          handleProductChange(index, "weight", e.target.value)
                        }
                        className="border p-2 rounded w-full"
                      />
                    </td>

                    <td className="p-2">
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
                        className="border p-2 rounded w-full"
                      />
                    </td>

                    <td className="p-2">₹{product.amount}</td>

                    <td className="p-2">
                      <button
                        type="button"
                        onClick={() => removeRow(index)}
                        className="bg-red-500 text-white px-2 py-1 rounded">
                               Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={addRow}
            className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
            Add Product
          </button>

          {/* <h2 className="text-xl font-semibold mt-8 mb-4">GST Details</h2> */}

          {/* <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block mb-2">CGST %</label>

              <input
                type="number"
                value={invoiceData.cgstRate}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    cgstRate: e.target.value,
                  })
                }
                className="border p-3 rounded w-full"
              />
            </div>

            <div>
              <label className="block mb-2">SGST %</label>

              <input
                type="number"
                value={invoiceData.sgstRate}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    sgstRate: e.target.value,
                  })
                }
                className="border p-3 rounded w-full"
              />
            </div>

            <div>
              <label className="block mb-2">IGST %</label>

              <input
                type="number"
                value={invoiceData.igstRate}
                onChange={(e) =>
                  setInvoiceData({
                    ...invoiceData,
                    igstRate: e.target.value,
                  })
                }
                className="border p-3 rounded w-full"
              />
            </div>
          </div> */}

          <h2 className="text-xl font-semibold mt-8 mb-4">
            Additional Charges
          </h2>

          <div className="grid md:grid-cols-4 gap-4 mt-4">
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
                className="border p-3 rounded w-full"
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
                className="border p-3 rounded w-full"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Loading Charges</label>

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
                className="border p-3 rounded w-full"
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
                className="border p-3 rounded w-full"
              />
            </div>
          </div>

          <div className="mt-8">
            <label className="block mb-2 font-semibold">Remarks / Notes</label>

            <textarea
              rows="4"
              placeholder="Enter remarks..."
              value={invoiceData.remarks}
              onChange={(e) =>
                setInvoiceData({
                  ...invoiceData,
                  remarks: e.target.value,
                })
              }
              className="border p-3 rounded w-full"
            />
          </div>

          <div className="bg-gray-100 border rounded-lg p-5 mt-8">
            <h2 className="font-bold text-xl mb-4">Tax Summary</h2>

            <div className="space-y-2">
              <p>
                Subtotal: <strong>₹{subtotal.toFixed(2)}</strong>
              </p>

              {/* <p>
                CGST: <strong>₹{cgstAmount.toFixed(2)}</strong>
              </p>

              <p>
                SGST: <strong>₹{sgstAmount.toFixed(2)}</strong>
              </p>

              <p>
                IGST: <strong>₹{igstAmount.toFixed(2)}</strong>
              </p>

              <p>
                Total GST: <strong>₹{gstAmount.toFixed(2)}</strong>
              </p> */}

              <hr />
              <p>
                Discount: <strong>₹{invoiceData.discount}</strong>
              </p>
              <p>
                Transport Charges:{" "}
                <strong>₹{invoiceData.transportCharges}</strong>
              </p>
              <p>
                Loading Charges: <strong>₹{invoiceData.loadingCharges}</strong>
              </p>
              <p>
                Other Charges: <strong>₹{invoiceData.otherCharges}</strong>
              </p>

              <hr />
              <h3 className="text-2xl font-bold text-green-600">
                Grand Total: ₹{grandTotal.toFixed(2)}
              </h3>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded mt-6">
            {loading ? "Creating..." : "Create Invoice"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Invoices;
