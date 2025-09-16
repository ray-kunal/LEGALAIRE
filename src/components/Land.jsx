import clsx from "clsx";
import React from "react";
import { useThemeStore } from "@/store/themeStore";
import { RiExternalLinkLine } from "react-icons/ri";
function Land() {
  const { darkmode } = useThemeStore();
  return (
    <div className="flex flex-col items-center mt-8 flex-1 space-y-6 w-screen">
      <h1 className="text-4xl sm:text-6xl text-center w-8/10 mb-0">Transforming complex legal challenges into simple, actionable solutions.</h1>
      <p className="text-2xl px-4 text-center w-8/10 sm:w-6/10">
        From contracts to compliance, we make legal easy.
      </p>
      <div className="flex flex-row w-full sm:w-1/5 items-center justify-center space-x-4 sm:justify-between text-xl font-semibold">
        <button
          className={clsx(
            "rounded-3xl w-24 sm:w-32 py-2 border-2 text-center",
            darkmode
              ? "border-white hover:bg-white hover:text-black"
              : "border-black hover:bg-black hover:text-white",
            "transition-all duration-300 hover:scale-105 cursor-pointer"
          )}
        >
          <span className="hover:text-gray-700">About us</span>
        </button>

        <button
          className={clsx(
            "rounded-3xl w-24 sm:w-32 py-2 border-2 flex items-center justify-center space-x-2",
            darkmode
              ? "border-white hover:bg-white hover:text-black"
              : "border-black hover:bg-black hover:text-white",
            "transition-all duration-300 hover:scale-105 cursor-pointer"
          )}
        >
          <span className="hover:text-gray-700">Legalaire</span>
          <RiExternalLinkLine />
        </button>
      </div>
    </div>
  );
}

export default Land;
