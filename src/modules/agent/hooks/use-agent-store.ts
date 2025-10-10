"use client";

import { Agent } from "@/generated/prisma";
import { create } from "zustand";

type AgentStoreType = {
  toDelete: Agent | null;
  toEdit: Agent | null;

  setToDelete: (user: Agent | null) => void;
  setToEdit: (user: Agent | null) => void;
};

export const useAgentStore = create<AgentStoreType>((set) => ({
  toDelete: null,
  toEdit: null,

  setToDelete(user) {
    set({ toDelete: user });
  },
  setToEdit(user) {
    set({ toEdit: user });
  },
}));
