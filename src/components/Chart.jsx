// src/components/Chart.jsx
import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Bar,
  Line,
  Legend,
} from "recharts";

/**
 * Chart component
 * Props:
 *  - data: array of { month, income, growth }
 */
export default function Chart({ data }) {
  const sampleData = [
    { month: "Jan", income: 2000, growth: 12 },
    { month: "Feb", income: 3500, growth: 25 },
    { month: "Mar", income: 5000, growth: 45 },
    { month: "Apr", income: 4200, growth: -8 },
    { month: "May", income: 6800, growth: 60 },
    { month: "Jun", income: 7900, growth: 16 },
  ];

  const chartData = data ?? sampleData;

  const formatCurrency = (value) =>
    typeof value === "number" ? `$${value.toLocaleString()}` : value;

  return (
    <div className="bg-white p-3 rounded-lg border">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-600 font-medium">Income Trend</div>
        <div className="text-xs text-gray-400">Last 6 months</div>
      </div>

      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip
              formatter={(value, name) => {
                if (name === "income") return [formatCurrency(value), "Income"];
                if (name === "growth") return [`${value}%`, "Growth"];
                return [value, name];
              }}
            />
            <Legend verticalAlign="top" height={24} />
            <Bar dataKey="income" barSize={16} fill="#A855F7" name="Income" radius={[6, 6, 0, 0]} />
            <Line type="monotone" dataKey="growth" stroke="#9333EA" strokeWidth={2} name="Growth (%)" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
