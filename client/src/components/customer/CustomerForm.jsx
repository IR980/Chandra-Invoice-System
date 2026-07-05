import { useState, useEffect } from "react";

const initialFormState = {customerName: "",address: "",phone: "",email: "",gstNumber: "",location: "",notes: "",};

const CustomerForm = ({onSubmit,initialData,loading,}) => {

  const [form, setForm] = useState(initialFormState);

  useEffect(() => {
    if (initialData) {
      setForm({customerName: initialData.customerName || "",
        address: initialData.address || "",
        phone: initialData.phone || "",
        email: initialData.email || "",
        // gstNumber: initialData.gstNumber || "",
        // location:initialData.location || "",
        notes: initialData.notes || "",
      });
    } else {
      setForm(initialFormState);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    console.log("Submitting Customer:",form);

    await onSubmit(form);

    if (!initialData) {
      setForm(initialFormState);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="rounded-xl shadow-md p-6 mb-8"
    >
      <h2 className="text-2xl mb-2 font-bold">
        {initialData
          ? "Update Customer"
          : ""}
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-3 rounded"
        />

        {/* <input
          type="text"
          name="gstNumber"
          placeholder="GST Number"
          value={form.gstNumber}
          onChange={handleChange}
          className="border p-3 rounded"
        /> */}

        {/* <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="border p-3 rounded"
        /> */}

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="border p-3 rounded"
          rows="3"
          required
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
          className="border p-3 rounded md:col-span-2"
          rows="3"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-6 py-3 rounded mt-4 cursor-pointer hover:bg-green-700"
      >
        {loading
          ? "Saving..."
          : initialData
          ? "Update Customer"
          : "Add Customer"}
      </button>
    </form>
  );
};

export default CustomerForm;