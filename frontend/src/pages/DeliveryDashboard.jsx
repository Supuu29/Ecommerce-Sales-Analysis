import React from "react";
import DeliveryOverview from "../components/DeliveryOverview";

function DeliveryDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Delivery Analytics</h2>
      <p className="text-muted">Delivery Performance Overview</p>

      <h4 className="mt-4">Delivery Statistics</h4>
      <DeliveryOverview />
    </div>
  );
}

export default DeliveryDashboard;
