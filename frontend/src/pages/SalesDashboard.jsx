import React from "react";
import SalesChart from "../components/SalesChart";
import RevenueChart from "../components/RevenueChart";

function SalesDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Sales Analytics</h2>
      <p className="text-muted">Sales & Revenue Performance</p>

      <div className="row mt-4">
        <div className="col-md-6 mb-3">
          <SalesChart />
        </div>

        <div className="col-md-6 mb-3">
          <RevenueChart />
        </div>
      </div>
    </div>
  );
}

export default SalesDashboard;