export default function SummaryCards(){
  const cards = [
    { title: "Total Earnings", value: "$1,25,000" },
    { title: "Payment Awaited", value: "$25,000" },
    { title: "Payment Overdue", value: "$25,000" }
  ];
  return (
    <div className="grid grid-cols-1 gap-3">
      {cards.map((c, i)=>(
        <div key={i} className="p-3 rounded-lg border bg-white">
          <div className="text-xs text-gray-500">{c.title}</div>
          <div className="font-bold text-lg">{c.value}</div>
        </div>
      ))}
    </div>
  );
}
