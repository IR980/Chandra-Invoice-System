import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import PaymentQRCode from "../components/common/PaymentQRCode";

import {
  getCompany,
  createCompany,
  updateCompany,
} from "../services/companyService";

function CompanySettings() {
  const [companyId, setCompanyId] = useState(null);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    companyName: "",
    address: "",
    location: "",
    gstNumber: "",
    panNumber: "",
    phone: "",
    email: "",
    website: "",
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifscCode: "",
    upiId: "",
    logo: "",
  });

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const { data } = await getCompany();

      if (data) {
        setCompanyId(data._id);

        setForm({
          companyName: data.companyName || "",
          address: data.address || "",
          location: data.location || "",
          gstNumber: data.gstNumber || "",
          panNumber: data.panNumber || "",
          phone: data.phone || "",
          email: data.email || "",
          website: data.website || "",
          bankName: data.bankName || "",
          accountHolder: data.accountHolder || "",
          accountNumber: data.accountNumber || "",
          ifscCode: data.ifscCode || "",
          upiId: data.upiId || "",
          logo: data.logo || "",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        if (form[key] !== null && form[key] !== undefined) {
          formData.append(key, form[key]);
        }
      });

      if (companyId) {
        await updateCompany(companyId, formData);

        toast.success("Company updated successfully");
      } else {
        await createCompany(formData);

        toast.success("Company created successfully");
      }

      fetchCompany();
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message || "Failed to save company settings",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {" "}
      <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-3xl p-8">
        {" "}
        <h1 className="text-4xl font-bold text-green-700 mb-8">
          Company Details{" "}
        </h1>
        <form onSubmit={submitHandler} className="grid md:grid-cols-2 gap-5">
          {/* Logo */}

          <div className="md:col-span-2">
            <label className="block mb-2 font-semibold text-2xl">Company Logo</label>

            {/* <input
              type="file"
              name="logo"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
            /> */}

            {form.logo && typeof form.logo === "string" && (
              <img
                src={form.logo}
                alt="Company Logo"
                className="h-24 mt-4 rounded"
              />
            )}
          </div>

          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={form.companyName}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <textarea
            rows="4"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="border p-3 rounded-xl md:col-span-2"
          />

          <input
            type="text"
            name="gstNumber"
            placeholder="GST Number"
            value={form.gstNumber}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="panNumber"
            placeholder="PAN Number"
            value={form.panNumber}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="website"
            placeholder="Website"
            value={form.website}
            onChange={handleChange}
            className="border p-3 rounded-xl md:col-span-2"
          />

          <div className="md:col-span-2 mt-4">
            <h2 className="text-2xl font-bold">Bank Details</h2>
          </div>

          <input
            type="text"
            name="bankName"
            placeholder="Bank Name"
            value={form.bankName}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="accountHolder"
            placeholder="Account Holder"
            value={form.accountHolder}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="accountNumber"
            placeholder="Account Number"
            value={form.accountNumber}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="ifscCode"
            placeholder="IFSC Code"
            value={form.ifscCode}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          />

          <div className="md:col-span-2 mt-4">
            <h2 className="text-2xl font-bold">UPI Details</h2>
          </div>

          <input
            type="text"
            name="upiId"
            placeholder="UPI ID"
            value={form.upiId}
            onChange={handleChange}
            className="border p-3 rounded-xl md:col-span-2"
          />

          {form.upiId && (
            <div className="md:col-span-2 border rounded-2xl p-5 flex justify-center">
              <PaymentQRCode
                upiId={form.upiId}
                companyName={form.companyName || "Chandra Enterprises"}
              />
            </div>
          )}

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold"
            >
              {loading
                ? "Saving..."
                : companyId
                  ? "Update Company Settings"
                  : "Save Company Settings"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CompanySettings;
