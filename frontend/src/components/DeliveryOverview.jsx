import React from "react";

function DeliveryOverview() {
  const data = [
    { title: "Average Delivery Days", value: "12.09 Days" },
    { title: "Late Orders", value: "7,307" },
    { title: "Late Delivery Rate", value: "7.57%" },
    { title: "Delivered Orders", value: "96,478" }
  ];

  return (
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
  );
}

export default DeliveryOverview;