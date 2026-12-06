import React from "react";
import QuickInsights from "../components/QuickInsights";
import SalesChart from "../components/SalesChart";
import OrderChart from "../components/OrderChart";
import RevenueChart from "../components/RevenueChart";
import PaymentChart from "../components/PaymentChart";
import DeliveryChart from "../components/DeliveryChart";
import ReviewChart from "../components/ReviewChart";

function Dashboard() {
  const cards = [
    { title: "Total Sales", value: "₹13.59M" },
    { title: "Total Orders", value: "98,666" },
    { title: "Total Customers", value: "96,096" },
    { title: "Total Products", value: "32,951" }
  ];

  const metrics = [
    { title: "Average Order Value", value: "₹137.75" },
    { title: "Delivered Orders", value: "96,478" },
    { title: "Average Review Score", value: "4.09/5" },
    { title: "Late Delivery Rate", value: "7.57%" }
  ];

  return (
    <div className="container-fluid p-4">
      <h2>E-Commerce Dashboard</h2>
      <p className="text-muted">Sales & Customer Behavior Analysis</p>

      <h4 className="mt-4">Main Overview</h4>
      <div className="row mt-3">
        {cards.map((card, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">{card.title}</h6>
                <h3>{card.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-4">Business Overview</h4>
      <div className="row mt-3">
        {metrics.map((metric, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h6 className="text-muted">{metric.title}</h6>
                <h3>{metric.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-4">Sales & Order Analytics</h4>
      <div className="row mt-3">
        <div className="col-md-6 mb-3"><SalesChart /></div>
        <div className="col-md-6 mb-3"><OrderChart /></div>
      </div>

      <h4 className="mt-4">Revenue & Payment Analytics</h4>
      <div className="row mt-3">
        <div className="col-md-6 mb-3"><RevenueChart /></div>
        <div className="col-md-6 mb-3"><PaymentChart /></div>
      </div>

      <h4 className="mt-4">Delivery & Review Analytics</h4>
      <div className="row mt-3">
        <div className="col-md-6 mb-3"><DeliveryChart /></div>
        <div className="col-md-6 mb-3"><ReviewChart /></div>
      </div>

      <QuickInsights />
    </div>
  );
}

export default Dashboard;