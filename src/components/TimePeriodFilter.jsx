// src/components/TimePeriodFilter.jsx
import { useState } from "react";
import { Calendar } from "lucide-react";

export default function TimePeriodFilter() {
  const [selected, setSelected] = useState("3Months");

  const options = ["1Month", "3Months", "1Year"];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-gray-700 font-medium">Time Period</h3>
        <span className="text-sm text-gray-400">dd:mm:yyyy - dd:mm:yyyy</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={`px-4 py-1.5 rounded-full border text-sm ${
              selected === opt
                ? "bg-purple-100 text-purple-600 border-purple-300 font-medium"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {opt}
          </button>
        ))}

        {/* Custom option with calendar icon */}
        <button
          onClick={() => setSelected("Custom")}
          className={`flex items-center gap-1 px-4 py-1.5 rounded-full border text-sm ${
            selected === "Custom"
              ? "bg-purple-100 text-purple-600 border-purple-300 font-medium"
              : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
          }`}
        >
          <Calendar size={16} />
          Custom
        </button>
      </div>
    </div>
  );
}
