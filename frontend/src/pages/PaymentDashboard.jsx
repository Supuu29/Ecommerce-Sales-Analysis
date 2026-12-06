import React from "react";
import PaymentOverview from "../components/PaymentOverview";

function PaymentDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Payment Analytics</h2>
      <p className="text-muted">Payment Methods & Transaction Overview</p>

      <h4 className="mt-4">Payment Statistics</h4>
      <PaymentOverview />
    </div>
  );
}

export default PaymentDashboard;
