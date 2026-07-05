import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {FaUser,FaEnvelope,FaLock,FaEye,FaEyeSlash,FaUserShield,FaFileInvoiceDollar,} from "react-icons/fa";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);

      toast.success("Registration Successful");

      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}

      <div className="hidden lg:flex w-1/2 bg-gray-700 text-white flex-col">
      <h1 className="text-5xl font-bold mb-4 ml-10 mt-6">Chandra Enterprises Invoice System</h1>
    
        <p className="text-xl text-white-100 text-center max-w-md ml-20 mt-6">
          Generate invoices, and manage customers, payments and reports.
        </p>
      </div>

      {/* Right Side */}

      <div className="flex-1 flex items-center justify-center bg-gray-700 p-6">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-black">Create Account</h2>

            <p className="text-black mt-2">Register your account</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
            {/* Name */}

            <div className="relative">
              <FaUser className="absolute top-4 left-4 text-white" />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Email */}

            <div className="relative">
              <FaEnvelope className="absolute top-4 left-4 text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Password */}

            <div className="relative">
              <FaLock className="absolute top-4 left-4 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* Role */}

            <div className="relative">
              <FaUserShield className="absolute top-4 left-4 text-gray-400" />

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="staff">Staff</option>

                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl font-semibold shadow-lg"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center text-gray-600">
            Already have an account?
            <Link
              to="/login"
              className="text-green-600 font-semibold ml-2 hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
