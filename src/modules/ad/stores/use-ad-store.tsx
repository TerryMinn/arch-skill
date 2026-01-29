"use client";

import { Ad } from "@/generated/prisma";
import { create } from "zustand";

type AdStoreType = {
  toDelete: Ad | null;
  toEdit: Ad | null;

  setToDelete: (ps: Ad | null) => void;
  setToEdit: (ps: Ad | null) => void;
};

export const useAdStore = create<AdStoreType>((set) => ({
  toDelete: null,
  toEdit: null,

  setToDelete(ps) {
    set({ toDelete: ps });
  },
  setToEdit(ps) {
    set({ toEdit: ps });
  },
}));
