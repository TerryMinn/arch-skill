"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import { Button } from "../../../components/ui/button";

const UserMutate = () => {
  return (
    <Sheet open={false}>
      <div className="flex items-center gap-5">
        <Button variant={"outline"}>Export</Button>
        <SheetTrigger asChild>
          <Button data-test-id={"open-model"}>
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
