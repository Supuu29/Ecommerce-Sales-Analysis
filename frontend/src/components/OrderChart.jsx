import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function OrderChart() {
  const data = [
    { month: "Jan", orders: 12000 },
    { month: "Feb", orders: 15000 },
    { month: "Mar", orders: 11000 },
    { month: "Apr", orders: 18000 },
    { month: "May", orders: 16000 },
    { month: "Jun", orders: 21000 }
  ];

  return (
    <div className="card shadow-sm border-0 p-3">
      <h5>Monthly Orders Trend</h5>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="orders" fill="#198754" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OrderChart;