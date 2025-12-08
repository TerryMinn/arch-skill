"use client";

import { PropertyTypeWithDelete } from "@/types/property-type";
import { create } from "zustand";

type PropertyTypeStore = {
  toDelete: PropertyTypeWithDelete | null;
  toEdit: PropertyTypeWithDelete | null;
  toWarn: PropertyTypeWithDelete | null;

  setToDelete: (ps: PropertyTypeWithDelete | null) => void;
  setToEdit: (ps: PropertyTypeWithDelete | null) => void;
  setToWarn: (ps: PropertyTypeWithDelete | null) => void;
};

export const usePropertyTypeStore = create<PropertyTypeStore>((set) => ({
  toDelete: null,
  toEdit: null,
  toWarn: null,

  setToDelete(ps) {
    set({ toDelete: ps });
  },
  setToEdit(ps) {
    set({ toEdit: ps });
  },
  setToWarn(ps) {
    set({ toWarn: ps });
  },
}));
