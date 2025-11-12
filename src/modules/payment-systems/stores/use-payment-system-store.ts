"use client";

import { PaymentSystem } from "@/generated/prisma";
import { create } from "zustand";

type PaymentSystemStoreType = {
  toDelete: PaymentSystem | null;
  toEdit: PaymentSystem | null;

  setToDelete: (ps: PaymentSystem | null) => void;
  setToEdit: (ps: PaymentSystem | null) => void;
};

export const usePaymentSystemStore = create<PaymentSystemStoreType>((set) => ({
  toDelete: null,
  toEdit: null,

  setToDelete(ps) {
    set({ toDelete: ps });
  },
  setToEdit(ps) {
    set({ toEdit: ps });
  },
}));
