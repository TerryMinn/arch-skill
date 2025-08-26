"use client";
import { ReactNode, createContext, useContext, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type CommingSoonContextType = {
  isCommingSoon: boolean;
  setIsCommingSoon: (isCommingSoon: boolean) => void;
};

const CommingSoonContext = createContext<CommingSoonContextType | undefined>(
  undefined
);

export const CommingSoonProvider = ({ children }: { children: ReactNode }) => {
  const [isCommingSoon, setIsCommingSoon] = useState(false);

  return (
    <CommingSoonContext.Provider value={{ isCommingSoon, setIsCommingSoon }}>
      {children}
      <AlertDialog open={isCommingSoon} onOpenChange={setIsCommingSoon}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>🚀 Coming Soon!</AlertDialogTitle>
            <AlertDialogDescription>
              This feature is not available yet. We’re working hard to bring it
              to you very soon.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Okay</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </CommingSoonContext.Provider>
  );
};

export const useCommingSoon = () => {
  const context = useContext(CommingSoonContext);
  if (context === undefined) {
    throw new Error("useCommingSoon must be used within a CommingSoonProvider");
  }
  return context;
};
