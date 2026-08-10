export default function DishCard({ dish, onAddDish  }) {
  return (
    <div className="relative mt-16 cursor-pointer" onClick={() => onAddDish(dish)}>
      <img src={dish.image} alt={dish.name} className="absolute left-1/2 -top-12 -translate-x-1/2 w-28 h-28 rounded-full object-cover shadow-lg"/>
      <div className="flex flex-col items-center bg-[#1F1D2B] pt-20 pb-6 text-center">
        <h3 className="min-h-12 text-sm font-medium text-white line-clamp-2 max-w-36">{dish.name}</h3>
        <p className="mt-2 text-sm text-white">${dish.price.toFixed(2)}</p>
        <span className="mt-1 text-sm text-[#ABBBC2]">{dish.bowls} Bowls available</span>
      </div>
    </div>
  );
}