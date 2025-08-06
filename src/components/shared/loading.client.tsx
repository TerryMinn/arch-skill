"use client";

import { Loader2 } from "lucide-react";
import React from "react";

const Loading = () => {
  return (
    <div>
      <Loader2 className="animate-spin text-neutral-800 size-10" />
    </div>
  );
};

export default Loading;
