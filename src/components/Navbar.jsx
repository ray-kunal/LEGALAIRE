"use client";
import React, { useEffect, useState } from "react";
import { FaMoon, FaSun, FaCheck } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { useThemeStore } from "@/store/themeStore";
import { useMobileStore } from "@/store/mobileStore";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const { darkmode, toggleDarkmode } = useThemeStore();
  const [ThemeChanger, setThemeChanger] = useState(false);
  const [isSidebar, setIsSidebar] = useState(false);
  const navContainer = React.useRef();
  const { isMobile, setIsMobile } = useMobileStore();
  useEffect(() => {
    if (darkmode) {
      navContainer.current.classList.add("dark");
    } else {
      navContainer.current.classList.remove("dark");
    }
  }, [darkmode]);

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (
  //       navContainer.current &&
  //       !navContainer.current.contains(event.target)
  //     ) {
  //       setThemeChanger(false);
  //     }
  //   };
  // }, []);
  // document.addEventListener("mousedown", handleClickOutside);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
    // console.log(isMobile);
  }, []);

  return (
    <nav
      className="w-screen p-4 flex justify-between items-center text-[#0a0a0a] bg-[#ffffff] selection:bg-[#0a0a0a] selection:text-[#ffffff]"
      ref={navContainer}
    >
      <h1 className="text-4xl font-bold text-center">LegalAire</h1>
      {isMobile ? (
        <div className="font-bold">
          {isSidebar ? <Sidebar sidebar={setIsSidebar}/> : <CiMenuBurger size={32} 
          onClick={() => setIsSidebar(!isSidebar)}
          />}
        </div>
      ) : (
        <div className="flex-none">
          <ul className="flex flex-col sm:flex-row sm:space-x-8 space-y-2 sm:space-y-0">
            <li>
              <span className="hoverList">LOGIN</span>
            </li>
            <li>
              <span className="hoverList">CONTACT</span>
            </li>
            <li className="relative">
              <span
                className="hoverList"
                onMouseEnter={() => setThemeChanger(true)}
                onMouseLeave={() => setThemeChanger(false)}
                onClick={() => setThemeChanger(!ThemeChanger)}
              >
                THEME
              </span>

              {ThemeChanger && (
                <div
                  className="absolute right-0 top-full mt-1 p-2 bg-gray-200 rounded shadow-lg w-auto min-w-[8rem]"
                  onMouseEnter={() => setThemeChanger(true)}
                  onMouseLeave={() => setThemeChanger(false)}
                >
                  <ul>
                    <li
                      className="flex items-center gap-x-2 cursor-pointer text-black p-1"
                      onClick={toggleDarkmode}
                    >
                      <FaSun /> Light{" "}
                      {!darkmode && <FaCheck className="ml-auto" />}
                    </li>
                    <li
                      className="flex items-center gap-x-2 cursor-pointer text-black p-1"
                      onClick={toggleDarkmode}
                    >
                      <FaMoon /> Dark{" "}
                      {darkmode && <FaCheck className="ml-auto" />}
                    </li>
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

// export default Navbar;
