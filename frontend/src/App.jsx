import React from "react";
import MLDashboard from "./pages/MLDashboard";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import SalesDashboard from "./pages/SalesDashboard";
import OrdersDashboard from "./pages/OrdersDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProductDashboard from "./pages/ProductDashboard";
import PaymentDashboard from "./pages/PaymentDashboard";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import ReviewDashboard from "./pages/ReviewDashboard";

function App() {
  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2 p-0">
            <Sidebar />
          </div>

          <div className="col-md-10">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sales" element={<SalesDashboard />} />
              <Route path="/orders" element={<OrdersDashboard />} />
              <Route path="/customers" element={<CustomerDashboard />} />
              <Route path="/products" element={<ProductDashboard />} />
              <Route path="/payments" element={<PaymentDashboard />} />
              <Route path="/delivery" element={<DeliveryDashboard />} />
              <Route path="/reviews" element={<ReviewDashboard />} />
              <Route path="/ml" element={<MLDashboard />} />
            </Routes>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;