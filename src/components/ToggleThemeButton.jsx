"use client";

import { motion } from "framer-motion";
import { FaMoon, FaSun } from "react-icons/fa";
import { useThemeStore } from "@/store/themeStore";

export function ToggleThemeButton() {
  const { darkmode, setDarkmode } = useThemeStore();

  return (
    <motion.button
      onClick={() => setDarkmode(!darkmode)}
      className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md"
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Icon wrapper */}
      <motion.div
        key={darkmode ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.3 }}
      >
        {darkmode ? (
          <FaMoon className="text-white text-xl" />
        ) : (
          <FaSun className="text-white text-xl" />
        )}
      </motion.div>
    </motion.button>
  );
}

export default ToggleThemeButton;
