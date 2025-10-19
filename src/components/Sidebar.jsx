import { NavLink } from "react-router-dom";
import ToggleTheme from "./ToggleTheme";
export default function Sidebar({
  isOpen,
  setIsOpen,
  isMobile,
  isDark,
  setIsDark,
}) {
  return (
    <aside
      className={`sticky top-0 flex flex-col h-[100vh] w-[200px] bg-[var(--sidebar-color)] p-[20px] max-[630px]:fixed max-[630px]:right-0 max-[630px]:top-0 max-[630px]:z-100 transition-transform duration-300 ${
        isOpen ? "max-[630px]:translate-x-0" : "max-[630px]:translate-x-[20rem]"
      }`}
    >
      <h1 className="pb-[20px] max-[630px]:hidden">Insightly</h1>
      <svg
        width="30px"
        height="30px"
        viewBox="0 0 24 24"
        className="close mb-[2rem] cursor-pointer fill-[var(--heading-color)] min-[630px]:hidden"
        onClick={() => setIsOpen(false)}
      >
        <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"></path>
      </svg>
      <div className="sidebar-links flex flex-col gap-[1rem]">
        <NavLink
          to="/"
          className={isMobile ? "mobile" : ""}
          onClick={() => setIsOpen(false)}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/analystics"
          className={isMobile ? "mobile" : ""}
          onClick={() => setIsOpen(false)}
        >
          Analystics
        </NavLink>
        <NavLink
          to="/posts"
          className={isMobile ? "mobile" : ""}
          onClick={() => setIsOpen(false)}
        >
          Posts
        </NavLink>
        <NavLink
          to="/settings"
          className={isMobile ? "mobile" : ""}
          onClick={() => setIsOpen(false)}
        >
          Settings
        </NavLink>
        <div className="toggle-theme min-[630px]:hidden">
          <ToggleTheme isDark={isDark} setIsDark={setIsDark} />
        </div>
      </div>
    </aside>
  );
}
