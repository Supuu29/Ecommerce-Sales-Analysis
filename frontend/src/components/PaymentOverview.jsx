import React from "react";

function PaymentOverview() {
  const data = [
    { title: "Credit Card Payments", value: "76,795" },
    { title: "Boleto Payments", value: "19,784" },
    { title: "Voucher Payments", value: "5,775" },
    { title: "Debit Card Payments", value: "1,529" }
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

export default PaymentOverview;