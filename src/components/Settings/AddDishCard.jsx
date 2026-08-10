export default function AddDishCard({ onClick }) {
  return (
    <button onClick={onClick} className="flex  h-[299px] cursor-pointer flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EA7C69]">
      <span className="text-[42px] text-[#EA7C69]">+</span>
      <span className="mt-6 font-semibold text-[#EA7C69]"> Add new dish</span>
    </button>
  );
}