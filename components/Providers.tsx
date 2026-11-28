"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

type ShopState = {
  category: string;
  setCategory: (id: string) => void;
  selectedCake: string | null;
  selectCake: (id: string) => void;
};

const ShopContext = createContext<ShopState | null>(null);

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside Providers");
  return ctx;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState("all");
  const [selectedCake, setSelectedCake] = useState<string | null>(null);

  const value = useMemo(
    () => ({ category, setCategory, selectedCake, selectCake: setSelectedCake }),
    [category, selectedCake]
  );

  return (
    <MotionConfig reducedMotion="user">
      <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
    </MotionConfig>
  );
}
