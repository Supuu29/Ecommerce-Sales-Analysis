import React from "react";
import CustomerOverview from "../components/CustomerOverview";

function CustomerDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Customer Analytics</h2>
      <p className="text-muted">Customer Behavior & Geographic Overview</p>

      <h4 className="mt-4">Customer Statistics</h4>
      <CustomerOverview />
    </div>
  );
}

export default CustomerDashboard;