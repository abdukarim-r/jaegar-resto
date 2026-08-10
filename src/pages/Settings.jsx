import Navbar from "../components/Main/Navbar";
import AddDishCard from "../components/Settings/AddDishCard";
import MenuItem from "../components/Settings/MenuItem";
import ProductCard from "../components/Settings/ProductCard";
import Sidebar from "../components/Sidebar/Sidebar";
import { useState } from "react";
import dishesData from "../data/dishes";
import DishModal from "../components/Settings/DishModal";


export default function Settings() {
    const [dishes, setDishes] = useState(() => {
        const saved = localStorage.getItem("dishes");

        return saved ? JSON.parse(saved) : dishesData;
    });
    const [isDishModalOpen, setIsDishModalOpen] = useState(false);
    const [selectedDish, setSelectedDish] = useState(null);
    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar
                homeIcon="/icons/home_inactivve.svg"
                settingsIcon="/icons/active_settings.svg"
            />
            <div className="flex flex-1 flex-col gap-6 p-6 min-h-0">
                <h2 className="shrink-0 text-3xl font-semibold text-white">
                    Settings
                </h2>
                <div className="flex flex-1 gap-6 min-h-0">
                    <div className="hide-scrollbar w-[320px] shrink-0 overflow-y-auto rounded-[8px] bg-[#1F1D2B]">
                        <MenuItem
                            itemIcon="/icons/heart.svg"
                            itemTitle="Appearance"
                            itemText="Dark and Light mode, Font size"
                        />
                        <MenuItem
                            itemIcon="/icons/building.svg"
                            itemTitle="Your Restaurant"
                            itemText="Dark and Light mode, Font size"
                        />
                        <MenuItem
                            active
                            itemIcon="/icons/Discount.svg"
                            itemTitle="Products Management"
                            itemText="Manage your product, pricing, etc"
                        />
                        <MenuItem
                            itemIcon="/icons/notification.svg"
                            itemTitle="Notifications"
                            itemText="Customize your notifications"
                        />
                        <MenuItem
                            itemIcon="/icons/security.svg"
                            itemTitle="Security"
                            itemText="Configure Password, PIN, etc"
                        />
                        <MenuItem
                            itemIcon="/icons/security.svg"
                            itemTitle="Security"
                            itemText="Configure Password, PIN, etc"
                        />
                        <MenuItem
                            itemIcon="/icons/info.svg"
                            itemTitle="About Us"
                            itemText="Find out more about Posly"
                        />
                    </div>
                    <div className="flex flex-1 flex-col rounded-[8px] bg-[#1F1D2B] p-6 gap-6 min-h-0">
                        <div className="flex shrink-0 items-center justify-between">
                            <h3 className="text-xl font-semibold text-white">
                                Products Management
                            </h3>
                            <button className="rounded-[8px] border shadow-[0_8px_24px_0_#9288E04D] border-[#393C49] px-4 py-3 text-white flex items-center gap-2.5 cursor-not-allowed">
                                <img src="/icons/filter.svg" alt="filter" />
                                Manage Categories
                            </button>
                        </div>
                        <div className="shrink-0">
                            <Navbar />
                        </div>
                        <div className="hide-scrollbar grid flex-1 auto-rows-min grid-cols-3 gap-4 overflow-y-auto content-start pr-1">
                            <AddDishCard onClick={() => {
                                setSelectedDish(null);
                                setIsDishModalOpen(true);
                            }}
                            />
                            {dishes.map((dish) => (
                                <ProductCard
                                    key={dish.id}
                                    dish={dish}
                                    onEdit={() => {
                                        setSelectedDish(dish);
                                        setIsDishModalOpen(true);
                                    }}
                                />
                            ))}
                        </div>
                        <div className="flex shrink-0 gap-4">
                            <button className="cursor-pointer h-12 w-[172px] rounded-[8px] border border-[#EA7C69] text-[#EA7C69]">
                                Discard Changes
                            </button>
                            <button
                                onClick={() => {
                                    localStorage.setItem("dishes", JSON.stringify(dishes));
                                    alert("Changes saved!");
                                }}
                                className="cursor-pointer h-12 w-[172px] rounded-[8px] bg-[#EA7C69] text-white shadow-[0_8px_24px_0_#EA7C694D]">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {isDishModalOpen && (
                <DishModal
                    onClose={() => setIsDishModalOpen(false)}
                    dishes={dishes}
                    setDishes={setDishes}
                    selectedDish={selectedDish}/>
            )}
        </div>
    );
}