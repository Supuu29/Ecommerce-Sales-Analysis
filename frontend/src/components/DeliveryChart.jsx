import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function DeliveryChart() {
  const data = [
    { name: "On-Time Orders", value: 89371 },
    { name: "Late Orders", value: 7307 }
  ];

  const COLORS = ["#198754", "#dc3545"];

  return (
    <div className="card shadow-sm border-0 p-3">
      <h5>Delivery Performance</h5>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DeliveryChart;