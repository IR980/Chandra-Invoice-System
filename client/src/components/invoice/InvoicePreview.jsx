import { QRCodeCanvas } from "qrcode.react";

const InvoicePreview = ({ company, customer, invoice }) => {
  return (
    <div
      id="invoice-preview"
      className="bg-white text-black p-8 shadow-lg max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="border-b-2 border-gray-500 pb-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="w-34">
            {company?.logo && (
              <img
                src={company.logo}
                alt="Company Logo"
                className="w-34 h-34 object-contain rounded-lg border"
              />
            )}
          </div>

          {/* Company Details */}
          <div className="flex-1 text-center px-6">
            <h1 className="text-4xl font-extrabold text-gray-900 uppercase">
              {company?.companyName}
            </h1>
            <p className="text-green-700 font-medium mt-1">
              Fresh Banana Supplier & Wholesale Trader
            </p>

            <p className="text-md text-black mt-2">{company?.address}</p>

            <p className="text-md text-black text--600">
              GST No: {company?.gstNumber}
            </p>

            <p className="text-md text-black">Phone: {company?.phone}</p>

            <p className="text-md text-black">Email: {company?.email}</p>
          </div>

          {/* Invoice Details */}
          <div className="text-right min-w-[220px]">
            <h2 className="text-3xl font-bold text-green-700">TAX INVOICE</h2>

            <div className="mt-3 text-sm space-y-1">
              <p>
                <strong>Invoice No:</strong> {invoice?.invoiceNumber}
              </p>

              <p>
                <strong>Invoice Date:</strong>{" "}
                {invoice?.invoiceDate?.slice(0, 10)}
              </p>

              {/* <p>
                <strong>Due Date:</strong> {invoice?.dueDate?.slice(0, 10)}
              </p> */}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Details */}
      <div className=" border-b">
        <div className=" rounded-lg p-5">
          <h3 className="text-lg font-bold text-blue-700 mb-4">
            Customer Details
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <span className="font-semibold">Customer Name :</span>
              <span>{customer?.customerName}</span>
            </div>

            <div>
              <span className="font-semibold">Address :</span>
              <span>{customer?.address}</span>
            </div>

            <div>
              <span className="font-semibold">Phone Number :</span>
              <span>{customer?.phone}</span>
            </div>

            {/* <div>
              <span className="font-semibold">GST Number :</span>
              <span>{customer?.gstNumber || "N/A"}</span>
            </div> */}
          </div>
        </div>
      </div>

      {/* Transport & Route Details */}
      <div className="mt-4 pb-6">
        <div className="grid grid-cols-2 gap-8">
          {/* Transport Information */}
          <div>
            <h4 className="font-semibold text-blue-700 mb-3">
              Transport Information
            </h4>

            <div className="space-y-2">
              <p>
                <span className="font-semibold">Driver Name :</span>{" "}
                {invoice?.driverName || "N/A"}
              </p>

              <p>
                <span className="font-semibold">Driver Mobile :</span>{" "}
                {invoice?.driverMobile || "N/A"}
              </p>

              <p>
                <span className="font-semibold">Vehicle Number :</span>{" "}
                {invoice?.vehicleNumber || "N/A"}
              </p>

              <p>
                <span className="font-semibold">Transport Company :</span>{" "}
                {invoice?.transportName || "N/A"}
              </p>
            </div>
          </div>

          {/* Route Information */}
          <div>
            <h4 className="font-semibold text-blue-700 mb-3">
              Route Information
            </h4>

            <div className="space-y-2">
              <p>
                <span className="font-semibold">From Address :</span>{" "}
                {invoice?.fromAddress || "N/A"}
              </p>

              <p>
                <span className="font-semibold">To Address :</span>{" "}
                {invoice?.toAddress || "N/A"}
              </p>

              <p>
                <span className="font-semibold">Dispatch Date :</span>{" "}
                {invoice?.dispatchDate
                  ? invoice.dispatchDate.slice(0, 10)
                  : "N/A"}
              </p>

              <p>
                <span className="font-semibold">Delivery Date :</span>{" "}
                {invoice?.deliveryDate
                  ? invoice.deliveryDate.slice(0, 10)
                  : "N/A"}
              </p>

              {/* <p>
                <span className="font-semibold">E-Way Bill No :</span>{" "}
                {invoice?.ewayBillNo || "N/A"}
              </p>

              <p>
                <span className="font-semibold">LR Number :</span>{" "}
                {invoice?.lrNumber || "N/A"}
              </p> */}
            </div>
          </div>
        </div>

        {invoice?.remarks && (
          <div className="mt-4">
            <p>
              <span className="font-semibold">Remarks :</span> {invoice.remarks}
            </p>
          </div>
        )}
      </div>

      {/* Product Table */}
      <div className="mt-4">
        <h3 className="font-bold text-lg mb-3">Product Details</h3>

        <table className="w-full border border-gray-400 text-sm">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="border p-2">Sr No.</th>
              <th className="border p-2">Product Name</th>
              <th className="border p-2">Caret</th>
              <th className="border p-2">Weight (Kg)</th>
              <th className="border p-2">Rate/Kg</th>
              <th className="border p-2">Amount</th>
            </tr>
          </thead>

          <tbody>
            {invoice?.products?.map((item, index) => (
              <tr
                key={item.srNo}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="border p-2 text-center">{item.srNo}</td>

                <td className="border p-2">{item.productType}</td>

                <td className="border p-2 text-center">{item.caret}</td>

                <td className="border p-2 text-center">{item.weight}</td>

                <td className="border p-2 text-right">
                  ₹{Number(item.ratePerKg).toFixed(2)}
                </td>

                <td className="border p-2 text-right font-medium">
                  ₹{Number(item.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invoice Summary */}
      <div className="flex justify-end mt-6">
        <div className="w-[420px] border rounded-lg overflow-hidden shadow-sm">
          <div className="bg-green-600 text-white p-3 font-bold">
            Invoice Summary
          </div>

          <div className="p-4 bg-white">
            <div className="flex justify-between py-1">
              <span>Subtotal</span>
              <span>₹{invoice?.subtotal?.toFixed(2)}</span>
            </div>

            {/* <div className="flex justify-between py-1">
              <span>CGST</span>
              <span>₹{invoice?.cgstAmount?.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-1">
              <span>SGST</span>
              <span>₹{invoice?.sgstAmount?.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-1">
              <span>IGST</span>
              <span>₹{invoice?.igstAmount?.toFixed(2)}</span>
            </div> */}

            <div className="flex justify-between py-1">
              <span>Transport Charges</span>
              <span>₹{invoice?.transportCharges?.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-1">
              <span>Loading Charges</span>
              <span>₹{invoice?.loadingCharges?.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-1">
              <span>Other Charges</span>
              <span>₹{invoice?.otherCharges?.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-1 text-red-600">
              <span>Discount</span>
              <span>- ₹{invoice?.discount?.toFixed(2)}</span>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between text-2xl font-bold text-green-700">
              <span>Grand Total</span>
              <span>₹{invoice?.grandTotal?.toFixed(2)}</span>
            </div>
            <div className="mt-4 border-t pt-3">
              <p className="font-semibold">Amount in Words :</p>

              <p className="italic">
                One Thousand Nine Hundred Forty-One Rupees Only
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="grid grid-cols-3 gap-6 mt-10 border-t pt-6">
        {/* Terms & Conditions */}
        <div>
          <h3 className="font-bold text-lg text-green-700 mb-3">
            Terms & Conditions
          </h3>

          <ul className="list-disc ml-5 space-y-1 text-sm">
            <li>Goods once sold will not be taken back.</li>
            <li>Payment due within 7 days.</li>
            <li>Subject to local jurisdiction.</li>
            <li>Transportation risk belongs to buyer.</li>
          </ul>
        </div>

        {/* QR Payment */}
        <div className="text-center">
          <h3 className="font-bold text-lg text-green-700 mb-3">Scan & Pay</h3>

          {company?.upiId && (
            <div className="inline-block border p-3 rounded-lg bg-white">
              <QRCodeCanvas
                value={`upi://pay?pa=${company.upiId}&pn=${company.companyName}&am=${invoice?.grandTotal}&cu=INR`}
                size={130}
              />
            </div>
          )}

          <p className="mt-2 text-sm">UPI ID: {company?.upiId}</p>
        </div>

        {/* Signature */}
        <div className="text-center">
          <h3 className="font-bold text-lg text-green-700 mb-3">
            Authorized Signatory
          </h3>

          {/* Optional Signature Image */}
          {company?.signature && (
            <img
              src={company.signature}
              alt="Signature"
              className="h-16 mx-auto object-contain"
            />
          )}

          <div className="border-t mt-8 pt-2">
            <p className="font-semibold">{company?.companyName}</p>

            <p className="text-sm text-gray-500">Authorized Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
