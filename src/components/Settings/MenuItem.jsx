export default function MenuItem({
  itemIcon,
  itemTitle,
  itemText,
  active = false,
}) {
  return (
    <div className={`relative px-7 py-6 cursor-pointer ${ active ? "bg-[#50343B]" : ""}`}>
      {active && (
        <div className="absolute right-0 top-1/2 h-10 w-1 -translate-y-1/2 rounded-l-full bg-[#EA7C69]" />
      )}
      <div className="flex items-start gap-3">
        <img src={itemIcon} alt={itemTitle} className={`mt-1 ${ active ? "w-3.5 h-3.5" : ""}`} />
        <div>
          <h3 className={`font-semibold ${active ? "text-[#EA7C69]" : "text-white"}`}>
            {itemTitle}
          </h3>
          <p className="mt-1 text-[#ABBBC2]">
            {itemText}
          </p>
        </div>
      </div>
    </div>
  );
}