import { Outlet, Link } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-yellow-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="space-x-4">
            <Link
              to="/login"
              className="hover:text-green-200"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="hover:text-green-200"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default AuthLayout;