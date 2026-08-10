export default function ProductCard({ dish, onEdit }) {
  return (
    <div className="flex h-[299px] flex-col overflow-hidden rounded-[8px] border border-[#393C49]">
      <div className="flex flex-1 flex-col items-center px-6 pt-6">
        <img
          src={dish.image}
          alt={dish.name}
          className="h-[132px] w-[132px] object-cover"/>
        <h2 className="mt-4 text-center text-[14px] font-medium text-white">
          {dish.name}
        </h2>
        <span className="mt-2 text-[14px] text-[#ABBBC2]">
          ${dish.price} • {dish.bowls} Bowls
        </span>
      </div>
      <button onClick={onEdit}  className="flex h-[52px] items-center cursor-pointer justify-center gap-2 bg-[#EA7C69]/20 text-[#EA7C69] transition hover:bg-[#EA7C69]/30">
        <img src="/icons/edit.svg" alt="Edit" />
        Edit dish
      </button>
    </div>
  );
}