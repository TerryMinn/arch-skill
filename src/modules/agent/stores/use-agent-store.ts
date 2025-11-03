"use client";

import { Agent } from "@/generated/prisma";
import { create } from "zustand";

type AgentStoreType = {
  toDelete: Agent | null;
  toEdit: Agent | null;
  toApprove: Agent | null;
  toReject: Agent | null;
  toViewDetail: Agent | null;

  setToDelete: (user: Agent | null) => void;
  setToEdit: (user: Agent | null) => void;
  setToApprove: (user: Agent | null) => void;
  setToReject: (user: Agent | null) => void;
  setToViewDetail: (user: Agent | null) => void;
};

export const useAgentStore = create<AgentStoreType>((set) => ({
  toDelete: null,
  toEdit: null,
  toApprove: null,
  toReject: null,
  toViewDetail: null,

  setToDelete(user) {
    set({ toDelete: user });
  },
  setToEdit(user) {
    set({ toEdit: user });
  },
  setToApprove(user) {
    set({ toApprove: user });
  },
  setToReject(user) {
    set({ toReject: user });
  },
  setToViewDetail(user) {
    set({ toViewDetail: user });
  },
}));
