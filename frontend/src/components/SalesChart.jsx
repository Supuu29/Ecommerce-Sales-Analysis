import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SalesChart() {
  const data = [
    { month: "Jan", sales: 1200000 },
    { month: "Feb", sales: 1500000 },
    { month: "Mar", sales: 1100000 },
    { month: "Apr", sales: 1800000 },
    { month: "May", sales: 1600000 },
    { month: "Jun", sales: 2100000 }
  ];

  return (
    <div className="card shadow-sm border-0 p-3">
      <h5>Monthly Sales Trend</h5>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#0d6efd"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;
