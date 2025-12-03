"use client";

import { Properties } from "@/generated/prisma";
import { CustomPropertyType } from "@/types/property";
import { create } from "zustand";

type PropertyStoreType = {
  toApprove: Properties | null;
  setToApprove: (prop: Properties | null) => void;
  toReject: Properties | null;
  setToReject: (prop: Properties | null) => void;
  toViewPayment: CustomPropertyType | null;
  setToViewPayment: (prop: CustomPropertyType | null) => void;
  toSoftDelete: CustomPropertyType | null;
  setToSoftDelete: (prop: CustomPropertyType | null) => void;
  toDelete: CustomPropertyType | null;
  setToDelete: (prop: CustomPropertyType | null) => void;
  toRestore: CustomPropertyType | null;
  setToRestore: (prop: CustomPropertyType | null) => void;
};

export const usePropertyStore = create<PropertyStoreType>((set) => ({
  toApprove: null,
  toReject: null,
  toViewPayment: null,
  toDelete: null,
  toSoftDelete: null,
  toRestore: null,

  setToApprove(prop) {
    set({ toApprove: prop });
  },
  setToReject(prop) {
    set({ toReject: prop });
  },
  setToViewPayment(prop) {
    set({ toViewPayment: prop });
  },
  setToSoftDelete(prop) {
    set({ toSoftDelete: prop });
  },
  setToDelete(prop) {
    set({ toDelete: prop });
  },
  setToRestore(prop) {
    set({ toRestore: prop });
  },
}));
