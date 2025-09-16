import clsx from 'clsx';

const statusStyle = {
  Paid: "bg-green-100 text-green-700",
  Overdue: "bg-red-100 text-red-700",
  Awaited: "bg-yellow-100 text-yellow-700",
  Draft: "bg-gray-100 text-gray-700",
  'Partially Paid': "bg-yellow-50 text-yellow-700"
};

export default function InvoiceItem({ title, amount, date, status }){
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border bg-white">
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-gray-400">{amount} · Due: {date}</div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={clsx("px-3 py-1 rounded-full text-xs font-medium", statusStyle[status])}>{status}</span>
        <button className="text-xs text-gray-400">⋯</button>
      </div>
    </div>
  )
}
