import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl,
} from "@/components/ui/form";
import type { InputType } from "../Input-controller";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown, PlusCircle, Loader2 } from "lucide-react";

type Item = {
  label: string;
  value: string | Record<string, string | number>;
};

const getComparableValue = (val: object | string | number) => {
  if (typeof val === "object" && val !== null && "value" in val) {
    return val.value;
  }
  return val;
};

const CommandInputFactory = ({
  control,
  name,
  placeholder,
  label,
  des,
  options,
  labelClassName,
  onCreate,
  pending,
}: InputType) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const items: Item[] = useMemo(() => {
    if (!options || options.length === 0) return [];

    const firstOption = options[0];
    const type = typeof firstOption;

    if (type === "string") {
      return options.map(
        (option): Item => ({
          label: option as unknown as string,
          value: option,
        })
      );
    }

    if (type === "object" && firstOption !== null) {
      if ("_id" in firstOption && "name" in firstOption) {
        return (
          options as Array<{ _id: string; name: string; box_code?: string }>
        ).map((option) => {
          const valueObj: Record<string, string | number> = {
            value: option._id,
            label: option.name,
          };
          if (option.box_code !== undefined) {
            valueObj.box_code = option.box_code;
          }
          return {
            label: option.name,
            value: valueObj,
          };
        });
      }
      if ("label" in firstOption && "value" in firstOption) {
        return (options as Array<{ label: string; value: string }>).map(
          (option): Item => ({
            label: option.label,
            value: option.value,
          })
        );
      }
    }
    return [];
  }, [options]);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const selectedLabel = items.find(
          (item) =>
            getComparableValue(item.value) === getComparableValue(field.value)
        )?.label;

        const handleCreate = () => {
          if (onCreate && search) {
            onCreate(search);
            field.onChange(search);
            setOpen(false);
          }
        };

        return (
          <FormItem className="flex flex-col">
            <FormLabel className={labelClassName}>{label}</FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    disabled={pending}
                    className={cn(
                      "w-full py-6 justify-between text-[10px]",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {selectedLabel || placeholder}
                    {pending ? (
                      <Loader2 className="ml-2 h-4 w-4 shrink-0 animate-spin opacity-50" />
                    ) : (
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    )}
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0">
                <Command>
                  <CommandInput
                    placeholder="Search..."
                    onValueChange={setSearch}
                  />
                  <CommandList className="max-w-[400px]">
                    <CommandEmpty>
                      {onCreate && search ? (
                        <div
                          role="button"
                          tabIndex={0}
                          className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleCreate();
                            }
                          }}
                          onClick={handleCreate}
                        >
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Create &ldquo;{search}&ldquo;
                        </div>
                      ) : (
                        <div className="py-6 text-center text-sm">
                          No results found.
                        </div>
                      )}
                    </CommandEmpty>
                    <CommandGroup>
                      {items.map((item, index) => {
                        const isSelected =
                          getComparableValue(item.value) ===
                          getComparableValue(field.value);
                        return (
                          <CommandItem
                            value={item.label}
                            key={index}
                            onSelect={() => {
                              field.onChange(item.value);
                              setOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                isSelected ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {item.label}
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {des && <FormDescription>{des}</FormDescription>}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default CommandInputFactory;
