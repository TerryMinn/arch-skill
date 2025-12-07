"use client";

import { PropertyType } from "@/generated/prisma";
import { create } from "zustand";

type PropertyTypeStore = {
  toDelete: PropertyType | null;
  toEdit: PropertyType | null;

  setToDelete: (ps: PropertyType | null) => void;
  setToEdit: (ps: PropertyType | null) => void;
};

export const usePropertyTypeStore = create<PropertyTypeStore>((set) => ({
  toDelete: null,
  toEdit: null,

  setToDelete(ps) {
    set({ toDelete: ps });
  },
  setToEdit(ps) {
    set({ toEdit: ps });
  },
}));
