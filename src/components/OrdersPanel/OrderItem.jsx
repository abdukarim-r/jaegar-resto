export default function OrderItem({
    dish,
    updateQty,
    removeDish,
}) {
    return (
        <div className="flex flex-col gap-3">
            <div className="grid grid-cols-[1fr_56px_70px] gap-3 items-center">
                <div className="flex items-center gap-3">
                    <img src={dish.image} alt={dish.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex flex-col max-w-36">
                        <h3 className="text-sm font-medium text-white truncate">
                            {dish.name}
                        </h3>
                        <span className="text-xs text-[#ABBBC2]">
                            ${dish.price.toFixed(2)}
                        </span>
                    </div>
                </div>

                <input
                    type="number"
                    min="1"
                    value={dish.qty}
                    onChange={(e) => updateQty(dish.id, e.target.value)}
                    className="h-12 w-14 rounded-lg bg-[#2D303E] text-center text-white outline-none border border-[#393C49] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"/>
                <span className="text-right text-white font-semibold">
                    ${(dish.price * dish.qty).toFixed(2)}
                </span>
            </div>
            <div className="grid grid-cols-[1fr_48px] gap-3">
                <input
                    type="text"
                    placeholder="Order Note..."
                    className="h-12 bg-[#2D303E] rounded-lg px-4 text-sm text-white placeholder:text-[#ABBBC2] outline-none border border-[#393C49]"
                />
                <button
                    onClick={() => removeDish(dish.id)}
                    className="h-12 w-12 border border-[#EA7C69] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#EA7C69]/10 transition">
                    <img  src="/icons/Delete.svg" lt="Delete"className="w-5 h-5"/>
                </button>
            </div>
        </div>
    );
}