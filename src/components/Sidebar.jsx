"use client";

import React from "react";
import { useThemeStore } from "@/store/themeStore";
import clsx from "clsx";
import {ToggleThemeButton} from "./ToggleThemeButton";  
function Sidebar({ sidebar }) {
  const { darkmode } = useThemeStore();

  return (
    <div
      className={clsx(
        "absolute top-0 left-0 w-screen h-screen z-50 flex flex-col items-center transition-all",
        darkmode ? "bg-black text-white opacity-70" : "bg-white text-black opacity-70"
      )}
    >
      <span
        className="text-2xl font-bold p-4 cursor-pointer hover:text-red-500"
        onClick={() => sidebar(false)}
      >
        ×
      </span>
      <ul className="p-4 flex-1 flex flex-col items-center text-2xl font-semibold space-y-6">
        <li><a href="#" className="hover:text-blue-500">Login</a></li>
        <li><a href="#" className="hover:text-blue-500">Contact Us</a></li>
        <li><ToggleThemeButton /></li>
      </ul>
    </div>
  );
}

export default Sidebar;
