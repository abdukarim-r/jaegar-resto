export default function TableHeader() {
  return (
    <div className="grid grid-cols-[1fr_60px_80px] items-center pb-4 border-b border-[#393C49]">
      <span className="text-white font-semibold">Item</span>
      <span className="text-white font-semibold text-center">Qty</span>
      <span className="text-white font-semibold text-right">Price</span>
    </div>
  );
}