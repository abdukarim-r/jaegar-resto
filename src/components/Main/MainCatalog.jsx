import DishCard from "./DishCard";
import dishesData from "../../data/dishes";

export default function MainCatalog({ onAddDish }) {
  const dishes =
    JSON.parse(localStorage.getItem("dishes")) || dishesData;

  return (
    <div className="hide-scrollbar flex-1 overflow-y-auto pr-2">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-7 pb-6">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onAddDish={onAddDish}
          />
        ))}
      </div>
    </div>
  );
}