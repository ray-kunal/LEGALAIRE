"use client";
import { create } from "zustand";

export const useThemeStore = create((set) => ({
  darkmode: true,
  toggleDarkmode: () => set((state) => ({ darkmode: !state.darkmode })),
  setDarkmode: (value) => set({ darkmode: value }),
}));
