import { useState } from "react";
import OrderItem from "./OrderItem";
import TableHeader from "./TableHeader";
import TotalPrice from "./TotalPrice";

export default function OrderPanel({
  orders,
  updateQty,
  removeDish,
  openPayment,
}) {
  const tabClassnameActive =
    "py-2 px-3 text-[14px] font-semibold text-center bg-[#EA7C69] text-white rounded-[8px]";

  const tabClassname =
    "py-2 px-3 text-[14px] font-semibold text-center text-[#EA7C69] rounded-[8px] border border-[#393C49] cursor-not-allowed";

  const [numbers] = useState(() =>
    Array.from({ length: 5 }, () => Math.floor(Math.random() * 10))
  );

  return (
    <div className="flex h-full min-h-0 flex-col rounded-[8px] bg-[#1F1D2B]">
      <div className="flex flex-1 min-h-0 flex-col p-6">
        <h2 className="text-[20px] font-semibold text-white">
          Orders #{numbers}
        </h2>
        <nav className="mt-6">
          <ul className="flex gap-2">
            <li>
              <button className={tabClassnameActive}>
                Dine In
              </button>
            </li>
            <li>
              <button className={tabClassname}>
                To Go
              </button>
            </li>
            <li>
              <button className={tabClassname}>
                Delivery
              </button>
            </li>
          </ul>
        </nav>
        <div className="mt-6 shrink-0">
          <TableHeader />
        </div>
        <div className="hide-scrollbar mt-6 flex flex-1 min-h-0 flex-col gap-6 overflow-y-auto pr-2">
          {orders.length === 0 ? (
            <p className="text-sm text-[#ABBBC2]">
              No dishes selected
            </p>
          ) : (
            orders.map((dish) => (
              <OrderItem
                key={dish.id}
                dish={dish}
                updateQty={updateQty}
                removeDish={removeDish}
              />
            ))
          )}
        </div>
      </div>
      <TotalPrice
        orders={orders}
        openPayment={openPayment}/>
    </div>
  );
}