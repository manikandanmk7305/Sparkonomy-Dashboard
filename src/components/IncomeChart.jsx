import {
  ResponsiveContainer, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Bar, Line, Legend
} from 'recharts';

const data = [
  { month: 'Jan', income: 2000, growth: 20 },
  { month: 'Feb', income: 4000, growth: 35 },
  { month: 'Mar', income: 7000, growth: 50 },
  { month: 'Apr', income: 9000, growth: 65 },
  { month: 'May', income: 6000, growth: 40 },
  { month: 'Jun', income: 10000, growth: 80 }
];

export default function IncomeChart(){
  return (
    <div className="bg-white p-3 rounded-lg border">
      <div className="text-sm text-gray-600 mb-2">Income Trend</div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" barSize={18} fill="#A855F7" />
            <Line type="monotone" dataKey="growth" stroke="#9333EA" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
