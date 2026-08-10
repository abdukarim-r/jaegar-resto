import MainCatalog from "./MainCatalog";
import Navbar from "./Navbar";

const date = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric",
}).format(new Date());

export default function MainContent({ onAddDish }) {
  return (
    <div className="MainContent flex flex-1 flex-col gap-6 p-6 min-h-0">
      <header className="shrink-0 flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-['Barlow'] text-3xl font-semibold text-white">
              Jaegar Resto
            </h1>
            <span className="font-['Barlow'] text-[16px] font-normal text-[#E0E6E9]">
              {date}
            </span>
          </div>
          <form className="h-12 w-70">
            <label className="flex items-center gap-2 rounded-lg border border-[#393C49] bg-[#2D303E] px-4 py-3">
              <img src="/icons/search.svg" className="h-5 w-5" alt="Search"/>
              <input type="search" placeholder="Search for food, coffee, etc..." className="w-full bg-transparent font-['Barlow'] text-[14px] font-normal text-white outline-none placeholder:text-[#889898]"/>
            </label>
          </form>
        </div>
        <Navbar />
      </header>
      <main className="flex flex-1 flex-col min-h-0">
        <section className="flex flex-1 flex-col min-h-0">
          <div className="mb-6 flex shrink-0 justify-between">
            <span className="font-['Barlow'] text-[20px] font-semibold text-white">
              Choose Dishes
            </span>
            <div className="flex h-12 w-28 cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#1F1D2B]">
              <img src="/icons/Dropdown.svg" alt="arrow down" />
              <span className="font-['Barlow'] text-[14px] font-medium text-white">
                Dine In
              </span>
            </div>
          </div>
          <MainCatalog onAddDish={onAddDish} />
        </section>
      </main>
    </div>
  );
}