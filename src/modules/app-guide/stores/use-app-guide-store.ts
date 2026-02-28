"use client";

import { AppGuideWithUser } from "@/types/app-guide-type";
import { create } from "zustand";

type AppGuideStoreType = {
  toDelete: AppGuideWithUser | null;
  toEdit: AppGuideWithUser | null;

  setToDelete: (guide: AppGuideWithUser | null) => void;
  setToEdit: (guide: AppGuideWithUser | null) => void;
};

export const useAppGuideStore = create<AppGuideStoreType>((set) => ({
  toDelete: null,
  toEdit: null,

  setToDelete(guide) {
    set({ toDelete: guide });
  },
  setToEdit(guide) {
    set({ toEdit: guide });
  },
}));
