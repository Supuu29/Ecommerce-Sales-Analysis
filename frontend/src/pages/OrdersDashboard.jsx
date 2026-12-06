import React from "react";
import OrderChart from "../components/OrderChart";

function OrdersDashboard() {
  const data = [
    { title: "Total Orders", value: "98,666" },
    { title: "Delivered Orders", value: "96,478" },
    { title: "Canceled Orders", value: "625" },
    { title: "Shipped Orders", value: "1,107" }
  ];

  return (
    <div className="container-fluid p-4">
      <h2>Orders Analytics</h2>
      <p className="text-muted">Order Status & Monthly Order Analysis</p>

      <div className="row mt-3">
        {data.map((item, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">{item.title}</h6>
                <h3>{item.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <OrderChart />
      </div>
    </div>
  );
}

export default OrdersDashboard;