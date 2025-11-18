"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Check, Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

export function LangSwitch() {
  const locale = useLocale();
  const router = useRouter();

  const changeLocale = (newLocale: string) => {
    document.cookie = `HINTHAR_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  const getDisplayText = () => {
    return locale === "en" ? "EN" : "MY";
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="scale-95 rounded-full gap-1"
        >
          <Languages className="size-[1.2rem]" />
          <span>{getDisplayText()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => changeLocale("en")}>
          English
          <Check
            size={14}
            className={cn("ml-auto", locale !== "en" && "hidden")}
          />
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLocale("mm")}>
          မြန်မာ (Myanmar)
          <Check
            size={14}
            className={cn("ml-auto", locale !== "mm" && "hidden")}
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
