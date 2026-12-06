import React from "react";

function CustomerOverview() {
  const data = [
    { title: "Total Customers", value: "96,096" },
    { title: "Customer Cities", value: "4,119" },
    { title: "Customer States", value: "27" }
  ];

  return (
    <div className="row mt-3">
      {data.map((item, index) => (
        <div className="col-md-4 mb-3" key={index}>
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

export default CustomerOverview;