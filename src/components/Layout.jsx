import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ToggleTheme from "./ToggleTheme";
import Sidebar from "./Sidebar";

export default function Layout() {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 630);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="layout flex">
      <Sidebar
        isOpen={isOpen}
        isDark={isDark}
        setIsDark={setIsDark}
        setIsOpen={setIsOpen}
        isMobile={isMobile}
      />
      <main className="mt-[20px] w-[80%] max-w-[1200px] mx-auto px-[1rem] max-[630px]:w-[95%]">
        <div className="navbar flex justify-between items-center gap-[1rem]">
          <h1>
            {location.pathname === "/"
              ? "Social Media Analystics"
              : location.pathname === "/analystics"
              ? "Analystics"
              : location.pathname === "/posts"
              ? "Posts"
              : "Settings"}{" "}
            {location.pathname === "/" ? (
              <span id="dashboard-label">Dashboard</span>
            ) : null}
          </h1>
          <svg
            width="30px"
            height="30px"
            viewBox="0 0 24 24"
            className="menu fill-[var(--heading-color)] cursor-pointer min-[630px]:hidden"
            onClick={() => setIsOpen(true)}
          >
            <path d="M3 4H21V6H3V4ZM9 11H21V13H9V11ZM3 18H21V20H3V18Z"></path>
          </svg>
          <div className="toggle-theme max-[630px]:hidden">
            <ToggleTheme isDark={isDark} setIsDark={setIsDark} />
          </div>
        </div>
        <br />
        <br />
        <Outlet />
        <br />
        <br />
      </main>
    </div>
  );
}
