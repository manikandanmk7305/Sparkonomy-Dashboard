// src/components/TimeFilter.jsx
import { useState } from "react";

export default function TimeFilter() {
  const [active, setActive] = useState("1M");

  const filters = [
    { label: "1 Month", value: "1M" },
    { label: "3 Months", value: "3M" },
    { label: "1 Year", value: "1Y" },
    { label: "Custom", value: "C" },
  ];

  return (
    <div className="flex gap-2 justify-center mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setActive(f.value)}
          className={`px-4 py-1 rounded-full border text-sm ${
            active === f.value
              ? "bg-purple-600 text-white"
              : "bg-white border-gray-300"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
