"use client";
import {create} from "zustand";

export const useMobileStore = create((set) => ({
  isMobile: false,
  setIsMobile: (value) => set({ isMobile: value }),
}));