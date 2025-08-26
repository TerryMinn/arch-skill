"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useCommingSoon } from "@/components/shared/provider/comming-soon.provider";

const UserMutate = () => {
  const { setIsCommingSoon } = useCommingSoon();
  return (
    <Sheet open={false}>
      <div className="flex items-center gap-5">
        <Button variant={"outline"} onClick={() => setIsCommingSoon(true)}>
          Export
        </Button>
        <SheetTrigger asChild>
          <Button
            data-test-id={"open-model"}
            onClick={() => setIsCommingSoon(true)}
          >
            Add User <PlusIcon />
          </Button>
        </SheetTrigger>
      </div>
      <SheetContent>
        <SheetHeader className="flex-1"></SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default UserMutate;
