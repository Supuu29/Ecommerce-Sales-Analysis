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

function RevenueChart() {
  const data = [
    { category: "Credit Card", revenue: 12542084 },
    { category: "Boleto", revenue: 2869361 },
    { category: "Voucher", revenue: 379436 },
    { category: "Debit Card", revenue: 217989 }
  ];

  const formatCurrency = (value) =>
    `₹${(value / 100000).toFixed(1)}L`;

  return (
    <div className="card shadow-sm border-0 p-3">
      <h5>Revenue by Payment Method</h5>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => `₹${value.toLocaleString("en-IN")}`} />
          <Bar dataKey="revenue" fill="#ffc107" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;