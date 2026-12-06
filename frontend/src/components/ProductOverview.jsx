import React from "react";

function ProductOverview() {
  const data = [
    { title: "Total Products", value: "32,951" },
    { title: "Product Categories", value: "74" },
    { title: "Total Product Revenue", value: "₹13.59M" }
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

export default ProductOverview;