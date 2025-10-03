"use client";

import { UserI } from "@/types/user";
import { create } from "zustand";

type UserActionStoreType = {
  toSendVerification: UserI | null;
  toBan: UserI | null;
  toUnban: UserI | null;
  setToSendVerification: (user: UserI | null) => void;
  setToBan: (user: UserI | null) => void;
  setToUnban: (user: UserI | null) => void;
};

export const useUserActionsStore = create<UserActionStoreType>((set) => ({
  toBan: null,
  toSendVerification: null,
  toUnban: null,
  setToBan(user) {
    set({ toBan: user });
  },
  setToUnban(user) {
    set({ toUnban: user });
  },
  setToSendVerification(user) {
    set({ toSendVerification: user });
  },
}));
