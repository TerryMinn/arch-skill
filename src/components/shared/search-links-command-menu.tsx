"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { NavItems } from "@/constants/side-bar";
import { ArrowRight, ChevronRight, Laptop, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { useSearchLinks } from "./provider/search-links.provider";
import { useTheme } from "./provider/theme.provider";

export function SearchLinksCommandMenu() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const { open, setOpen } = useSearchLinks();
  const t = useTranslations();

  const runCommand = React.useCallback(
    (command: () => unknown) => {
      setOpen(false);
      command();
    },
    [setOpen]
  );

  return (
    <CommandDialog modal open={open} onOpenChange={setOpen}>
      <CommandInput placeholder={t("General.cmdSearch")} />
      <CommandList>
        <ScrollArea type="hover" className="h-72 pe-1">
          <CommandEmpty>{t("General.noResults")}</CommandEmpty>
          {NavItems.map((group) => (
            <CommandGroup
              key={group.title}
              heading={t(`Sidebar.${group.title.toLocaleLowerCase()}`)}
            >
              {group.items.map((navItem, i) => {
                if (navItem.url)
                  return (
                    <CommandItem
                      key={`${navItem.url}-${i}`}
                      value={navItem.title}
                      onSelect={() => {
                        runCommand(() => router.push(navItem.url));
                      }}
                    >
                      <div className="flex size-4 items-center justify-center">
                        <ArrowRight className="text-muted-foreground/80 size-2" />
                      </div>
                      {t(`Sidebar.${navItem.intl}`)}
                    </CommandItem>
                  );

                return navItem.items?.map((subItem, i) => (
                  <CommandItem
                    key={`${navItem.title}-${subItem.url == "/dashboard/properties" ? "/dashboard/properties/listing" : subItem.url}-${i}`}
                    value={`${navItem.title}-${subItem.url == "/dashboard/properties" ? "/dashboard/properties/listing" : subItem.url}`}
                    onSelect={() => {
                      runCommand(() => router.push(subItem.url as string));
                    }}
                  >
                    <div className="flex size-4 items-center justify-center">
                      <ArrowRight className="text-muted-foreground/80 size-2" />
                    </div>
                    {t(`Sidebar.${navItem.intl}`)}
                    <ChevronRight /> {t(`Sidebar.${subItem.intl}`)}
                  </CommandItem>
                ));
              })}
            </CommandGroup>
          ))}
          <CommandSeparator />
          <CommandGroup heading={t("General.theme")}>
            <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
              <Sun /> <span>{t("General.light")}</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
              <Moon className="scale-90" />
              <span>{t("General.dark")}</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
              <Laptop />
              <span>{t("General.system")}</span>
            </CommandItem>
          </CommandGroup>
        </ScrollArea>
      </CommandList>
    </CommandDialog>
  );
}
