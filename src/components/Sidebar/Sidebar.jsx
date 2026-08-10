import { NavLink } from "react-router-dom";
import SidebarButton from "./SidebarButton";

export default function Sidebar({
  homeIcon = "/icons/Home.svg",
  settingsIcon = "/icons/Settings.svg",
}) {
  return (
    <aside className="w-[104px] h-screen shrink-0">
      <div className="flex h-full flex-col rounded-r-3xl bg-[#1F1D2B] py-6">
        <div className="flex flex-col items-center">
          <img src="/icons/Logo.svg" alt="Logo" className="h-14 w-14"/>
          <div className="mt-6 flex flex-col gap-2">
            <NavLink to="/">
              {({ isActive }) => (
                <SidebarButton
                  icon={homeIcon}
                  active={isActive}
                  alt="Home"
                />
              )}
            </NavLink>
            <SidebarButton icon="/icons/Discount.svg" alt="Discount"/>
            <SidebarButton icon="/icons/Dashboard.svg" alt="Dashboard"/>
            <SidebarButton icon="/icons/Message.svg" alt="Message"/>
            <SidebarButton icon="/icons/bell.svg" alt="Bell"/>
            <NavLink to="/settings">
              {({ isActive }) => (
                <SidebarButton
                  icon={settingsIcon}
                  active={isActive}
                  alt="Settings"
                />
              )}
            </NavLink>
          </div>
        </div>
        <div className="mt-auto flex justify-center pt-6 pb-6">
          <SidebarButton icon="/icons/Log_out.svg" alt="Logout"/>
        </div>
      </div>
    </aside>
  );
}