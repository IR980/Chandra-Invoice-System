import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CustomerForm from "../components/customer/CustomerForm";

import {getCustomers,createCustomer,updateCustomer,deleteCustomer,} from "../services/customerService";
import { useNotification } from "../context/NotificationContext";

const Customers = () => {
  const [customers, setCustomers] = useState([]);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [pages, setPages] = useState(1);

  const [loading, setLoading] = useState(false);

  const [editCustomer, setEditCustomer] = useState(null);
  const {loadNotifications} = useNotification();
  
  const fetchCustomers = async () => {
    try {
      const { data } = await getCustomers(page, search);

      console.log("Customers:", data);

      setCustomers(data.customers);

      setPages(data.pages);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [page, search]);

  const handleCreate = async (customerData) => {
    try {
      setLoading(true);
      
      await createCustomer(customerData);
      await loadNotifications();
      toast.success("Customer added successfully");

      fetchCustomers();

      setLoading(false);
    } catch (error) {
      setLoading(false);

      toast.error(error?.response?.data?.message || "Failed to add customer");
    }
  };

  const handleUpdate = async (customerData) => {
    try {
      setLoading(true);

      await updateCustomer(editCustomer._id, customerData);

      toast.success("Customer updated successfully");

      setEditCustomer(null);

      fetchCustomers();

      setLoading(false);
    } catch (error) {
      setLoading(false);

      toast.error("Failed to update customer");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete Customer?");

    if (!confirmDelete) return;

    try {
      await deleteCustomer(id);

      toast.success("Customer deleted successfully");

      fetchCustomers();
    } catch (error) {
      toast.error("Failed to delete customer");
    }
  };

  return (
    <div className="bg-white">
      <div className="flex justify-around items-center p-5 bg-green-500">
        <h1 className="text-4xl font-bold ">Customer Management</h1>

        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-80 border p-3 rounded"
        />
      </div>

      <CustomerForm
        onSubmit={editCustomer ? handleUpdate : handleCreate}
        initialData={editCustomer}
        loading={loading}
      />

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-green-500">
            <tr>
              <th className="p-3">So.</th>

              <th className="p-3">Name</th>

              <th className="p-3">Phone</th>

              <th className="p-3">Email</th>

              {/* <th className="p-3">GST</th> */}

              <th className="p-3">Address</th>

              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers.map((customer,index) => (
                <tr key={customer._id} className="border-t">
                  <td className="p-3 text-center">{(page - 1) * 10 + index + 1}</td>

                  <td className="p-3">{customer.customerName}</td>

                  <td className="p-3">{customer.phone}</td>

                  <td className="p-3">{customer.email}</td>

                  {/* <td className="p-3">{customer.gstNumber}</td> */}

                  <td className="p-3">{customer.address}</td>

                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => setEditCustomer(customer)}
                      className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer">
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(customer._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-6">
                  No Customers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2 mt-5">
        {[...Array(pages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setPage(index + 1)}
            className={`px-4 py-2 rounded ${
              page === index + 1 ? "bg-green-600 text-white" : "bg-green-600"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Customers;
