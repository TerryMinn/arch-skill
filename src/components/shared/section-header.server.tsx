import { cn } from "@/lib/utils";
import React from "react";

interface SectionHeaderrProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  des: string;
  children?: React.ReactNode;
  fixed?: boolean;
  ref?: React.Ref<HTMLElement>;
}

const SectionHeader = ({
  className,
  fixed,
  des,
  title,
  children,
}: SectionHeaderrProps) => {
  return (
    <div
      className={cn(
        "flex items-center gap-3 bg-background px-4 py-2 sm:gap-4",
        fixed && "header-fixed peer/header fixed z-50 w-[inherit] rounded-md",
        className
      )}
    >
      <div className="w-full flex justify-between items-center">
        <div>
          <h1 className="font-bold text-2xl">{title}</h1>
          <p className="text-muted-foreground">{des}</p>
        </div>

        {children}
      </div>
    </div>
  );
};

export default SectionHeader;
