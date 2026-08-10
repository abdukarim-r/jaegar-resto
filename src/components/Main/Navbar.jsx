import { useState } from "react";


export default function Navbar() {
    const [active, setActive] = useState("Hot dishes");
    const tabs = [
        "Hot dishes",
        "Cold dishes",
        "Soup",
        "Grill",
        "Appetizer",
        "Desert"
    ];

    return (
        <nav>
            <ul className="flex border-b border-[#393C49] justify-between pr-[22%]">
                {tabs.map((tab) => (
                    <li key={tab}>
                        <button onClick={() => setActive(tab)} className={`relative cursor-pointer pb-5 font-['Barlow'] text-[14px] font-semibold transition-colors duration-300 ${active === tab ? "text-[#EA7C69]" : "text-white hover:text-[#EA7C69]"}`}>
                            {tab}
                            <span className={`absolute left-0 -bottom-[1px] h-[3px] rounded-full bg-[#EA7C69] transition-all duration-300 ${active === tab ? "w-full" : "w-0"}`}></span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
