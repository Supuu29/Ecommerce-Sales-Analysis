import React from "react";

function ReviewOverview() {
  const data = [
    { title: "Total Reviews", value: "99,224" },
    { title: "Average Review Score", value: "4.09/5" },
    { title: "5 Star Reviews", value: "57,328" },
    { title: "1 Star Reviews", value: "11,424" }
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

export default ReviewOverview;