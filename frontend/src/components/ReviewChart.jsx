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

function ReviewChart() {
  const data = [
    { rating: "1 Star", reviews: 11424 },
    { rating: "2 Stars", reviews: 3150 },
    { rating: "3 Stars", reviews: 8179 },
    { rating: "4 Stars", reviews: 19143 },
    { rating: "5 Stars", reviews: 57328 }
  ];

  return (
    <div className="card shadow-sm border-0 p-3">
      <h5>Customer Review Distribution</h5>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="rating" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="reviews" fill="#6f42c1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ReviewChart;