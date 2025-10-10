"use client";

import { UserI } from "@/types/user";
import { create } from "zustand";

type UserActionStoreType = {
  toSendVerification: UserI | null;
  toBan: UserI | null;
  toUnban: UserI | null;
  toDelete: UserI | null;
  toEdit: UserI | null;
  toCreateAgent: UserI | null;
  setToSendVerification: (user: UserI | null) => void;
  setToBan: (user: UserI | null) => void;
  setToUnban: (user: UserI | null) => void;
  setToDelete: (user: UserI | null) => void;
  setToEdit: (user: UserI | null) => void;
  setToCreateAgent: (user: UserI | null) => void;
};

export const useUserActionsStore = create<UserActionStoreType>((set) => ({
  toBan: null,
  toSendVerification: null,
  toUnban: null,
  toDelete: null,
  toEdit: null,
  toCreateAgent: null,
  setToBan(user) {
    set({ toBan: user });
  },
  setToUnban(user) {
    set({ toUnban: user });
  },
  setToSendVerification(user) {
    set({ toSendVerification: user });
  },
  setToDelete(user) {
    set({ toDelete: user });
  },
  setToEdit(user) {
    set({ toEdit: user });
  },
  setToCreateAgent(user) {
    set({ toCreateAgent: user });
  },
}));
