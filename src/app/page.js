"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import { useThemeStore } from "@/store/themeStore";
import Land from "@/components/Land";
export default function Home() {
  const { darkmode } = useThemeStore();
  const mainBodyRef = React.useRef();
  React.useEffect(() => {
    if (darkmode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkmode]);
  return (
    <div className="flex flex-col min-h-screen w-screen">
      <Navbar/>
      <Land />
    </div>
  );
}
