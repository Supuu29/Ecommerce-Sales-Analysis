import React from "react";
import ProductOverview from "../components/ProductOverview";

function ProductDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Product Analytics</h2>

      <p className="text-muted">
        Product & Category Overview
      </p>

      <h4 className="mt-4">Product Statistics</h4>

      <ProductOverview />
    </div>
  );
}

export default ProductDashboard;