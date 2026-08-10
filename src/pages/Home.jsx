import { useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";
import MainContent from "../components/Main/MainContent";
import OrderPanel from "../components/OrdersPanel/OrderPanel";
import PaymentModal from "../components/Payment/PaymentModal";

export default function Home() {
    const [orders, setOrders] = useState([]);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    function handleAddDish(dish) {
        setOrders((prevOrders) => {
            const existingDish = prevOrders.find(
                (item) => item.id === dish.id
            );

            if (existingDish) {
                return prevOrders.map((item) =>
                    item.id === dish.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }

            return [
                ...prevOrders,
                {
                    ...dish,
                    qty: 1,
                    note: "",
                },
            ];
        });
    }

    function updateQty(id, value) {
        const qty = Math.max(1, Number(value) || 1);

        setOrders((prevOrders) =>
            prevOrders.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        qty,
                    }
                    : item
            )
        );
    }

    function removeDish(id) {
        setOrders((prevOrders) =>
            prevOrders.filter((item) => item.id !== id)
        );
    }

    return (
        <div className="app h-screen">
            <Sidebar
                homeIcon="/icons/Home.svg"
                settingsIcon="/icons/Settings.svg"/>
            <MainContent onAddDish={handleAddDish}/>
            <OrderPanel
                orders={orders}
                updateQty={updateQty}
                removeDish={removeDish}
                openPayment={() => setIsPaymentOpen(true)}/>
            {isPaymentOpen && (
                <PaymentModal
                    onClose={() => setIsPaymentOpen(false)}/>
            )}
        </div>
    );
}


