export default function TotalPrice({
  orders,
  openPayment,
}) {
  const totalPrice = orders.reduce(
    (sum, dish) => sum + dish.price * dish.qty,
    0
  );

  return (
    <div className="shrink-0 border-t border-[#393C49] p-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <span className="text-[14px] font-normal text-[#ABBBC2]">
            Discount
          </span>
          <span className="text-[16px] font-medium text-white">
            $0
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[14px] font-normal text-[#ABBBC2]">
            Sub total
          </span>
          <span className="text-[16px] font-medium text-white">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>
      <button
        onClick={openPayment}
        disabled={orders.length === 0}
        className={`mt-6 h-12 w-full rounded-[8px] font-semibold ${
          orders.length === 0
            ? "cursor-not-allowed bg-[#393C49] text-[#ABBBC2]"
            : "cursor-pointer bg-[#EA7C69] text-white shadow-[0_8px_24px_0_#EA7C694D]"
        }`}>
        Continue to Payment
      </button>
    </div>
  );
}