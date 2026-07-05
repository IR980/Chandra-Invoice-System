import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {FaEnvelope,FaLock,FaEye,FaEyeSlash,FaFileInvoiceDollar,} from "react-icons/fa";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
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
      const res = await API.post("/auth/login", form);

      login(res.data.user, res.data.token);

      toast.success("Login Successful");

      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}

      <div className="hidden lg:flex w-1/2 bg-gray-700 text-white flex-col">
        <h1 className="text-5xl font-bold mb-4 ml-10 mt-8">Chandra Enterprises Invoice System</h1>

        <p className="text-xl text-white ml-14 mt-6 text-center max-w-md">
          Professional Invoice & Billing Management System for business.
        </p>
      </div>

      {/* Right Side */}

      <div className="flex-1 flex items-center justify-center bg-gray-700 p-6">
        <div className="bg-white h-150 w-full max-w-md rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-800">Welcome Back</h2>

            <p className="text-gray-500 mt-2">Login to your account</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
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

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl font-semibold shadow-lg"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center text-gray-600">
            Don't have an account?
            <Link
              to="/register"
              className="text-green-600 font-semibold ml-2 hover:underline"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
