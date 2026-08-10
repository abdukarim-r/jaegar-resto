export default function SidebarButton({
  icon,
  active = false,
  alt,
}) {
  return (
    <div className={`flex h-20 w-[104px] items-center justify-center ${active ? "rounded-l-3xl bg-[#252836]" : ""}`}>
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all ${ active ? "bg-[#EA7C69] shadow-[0_8px_24px_0_#EA7C694D]" : "hover:bg-[#EA7C69]/10"}`}>
        <img src={icon} alt={alt} className="h-6 w-6"/>
      </div>
    </div>
  );
}