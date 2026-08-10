import { useEffect, useState } from "react";

export default function DishModal({
  onClose,
  dishes,
  setDishes,
  selectedDish,
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [bowls, setBowls] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!selectedDish) {
      setName("");
      setPrice("");
      setBowls("");
      setPreview("");
      setImage(null);
      return;
    }

    setName(selectedDish.name);
    setPrice(selectedDish.price);
    setBowls(selectedDish.bowls);
    setPreview(selectedDish.image);
  }, [selectedDish]);

  function handleSave() {
    if (!name || !price || !bowls || !preview) {
      alert("Fill all fields");
      return;
    }

    if (selectedDish) {
      setDishes(
        dishes.map((dish) =>
          dish.id === selectedDish.id
            ? {
                ...dish,
                name,
                price: Number(price),
                bowls: Number(bowls),
                image: preview,
              }
            : dish
        )
      );
    } else {
      setDishes([
        ...dishes,
        {
          id: Date.now(),
          name,
          price: Number(price),
          bowls: Number(bowls),
          image: preview,
        },
      ]);
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[520px] rounded-[16px] bg-[#1F1D2B] p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">
            {selectedDish ? "Edit Dish" : "Add Dish"}
          </h2>
          <button onClick={onClose} className="cursor-pointer text-3xl text-white">
            ×
          </button>
        </div>
        <div className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block text-sm text-white">
              Dish Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                setImage(file);
                setPreview(URL.createObjectURL(file));
              }}
              className="w-full cursor-pointer rounded-[8px] border border-[#393C49] bg-[#2D303E] p-3 text-white"/>
            {preview && (
              <div className="mt-4 flex justify-center">
                <img src={preview} alt="Preview" className="h-32 w-32 rounded-full object-cover"/>
              </div>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm text-white">Dish Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter dish name"
              className="h-12 w-full rounded-[8px] border border-[#393C49] bg-[#2D303E] px-4 text-white outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm text-white">
                Price
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="h-12 w-full rounded-[8px] border border-[#393C49] bg-[#2D303E] px-4 text-white outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-white">
                Bowls
              </label>
              <input
                type="number"
                min="0"
                value={bowls}
                onChange={(e) => setBowls(e.target.value)}
                placeholder="0"
                className="h-12 w-full rounded-[8px] border border-[#393C49] bg-[#2D303E] px-4 text-white outline-none"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <button
              onClick={onClose}
              className="h-12 flex-1 cursor-pointer rounded-[8px] border border-[#EA7C69] text-[#EA7C69]">
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="h-12 flex-1 cursor-pointer rounded-[8px] bg-[#EA7C69] text-white">
              {selectedDish ? "Save Changes" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}