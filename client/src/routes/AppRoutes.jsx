// import { Routes, Route } from "react-router-dom";

// import MainLayout from "../layouts/MainLayout";
// import Dashboard from "../pages/Dashboard";
// import Customers from "../pages/Customers";
// import Invoices from "../pages/Invoices";
// import CompanySettings from "../pages/CompanySettings";
// import InvoicePreviewPage from "../pages/InvoicePreviewPage";
// import InvoiceHistory from "../pages/InvoiceHistory";
// import PaymentHistory from "../pages/PaymentHistory";
// import EditInvoice from "../pages/EditInvoice";

// function AppRoutes() {
//   return (
//     <Routes>
//       <Route element={<MainLayout />}>
//         <Route path="/" element={<Dashboard />} />

//         <Route path="/customers" element={<Customers />} />

//         <Route path="/invoices" element={<Invoices />} />

//         <Route path="/invoice-history" element={<InvoiceHistory />} />

//         <Route path="/payment-history" element={<PaymentHistory />} />

//         {/* <Route path="/invoice-preview" element={<InvoicePreviewPage />} /> */}

//         <Route path="/invoice/:id" element={<InvoicePreviewPage />} />

//         <Route path="/invoice/edit/:id" element={<EditInvoice />} />

//         <Route path="/company-settings" element={<CompanySettings />} />
//       </Route>
//     </Routes>
//   );
// }

// export default AppRoutes;

import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import Customers from "../pages/Customers";
import Invoices from "../pages/Invoices";
import CompanySettings from "../pages/CompanySettings";
import InvoicePreviewPage from "../pages/InvoicePreviewPage";
import InvoiceHistory from "../pages/InvoiceHistory";
import PaymentHistory from "../pages/PaymentHistory";
import EditInvoice from "../pages/EditInvoice";

import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />

        <Route path="/customers" element={<Customers />} />

        <Route path="/invoices" element={<Invoices />} />

        <Route path="/invoice-history" element={<InvoiceHistory />} />

        <Route path="/payment-history" element={<PaymentHistory />} />

        <Route path="/invoice/:id" element={<InvoicePreviewPage />} />

        <Route path="/invoice/edit/:id" element={<EditInvoice />} />

        <Route path="/company-settings" element={<CompanySettings />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
