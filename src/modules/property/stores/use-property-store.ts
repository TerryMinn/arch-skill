"use client";

import { Properties } from "@/generated/prisma";
import { create } from "zustand";

type PropertyStoreType = {
  toApprove: Properties | null;
  setToApprove: (prop: Properties | null) => void;
  toReject: Properties | null;
  setToReject: (prop: Properties | null) => void;
};

export const usePropertyStore = create<PropertyStoreType>((set) => ({
  toApprove: null,
  toReject: null,

  setToApprove(prop) {
    set({ toApprove: prop });
  },
  setToReject(prop) {
    set({ toReject: prop });
  },
}));
