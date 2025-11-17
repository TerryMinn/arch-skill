import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Control, FieldValues } from "react-hook-form";

export type SelectFactoryProps<T extends FieldValues = FieldValues> = {
  label?: string;
  placeholder?: string;
  control: Control<T>;
  name: keyof T;
  des?: string;
  options: Record<string, string>[];
  labelClassName?: string;
};

type ItemI = {
  label: string | Record<string, string>;
  value: string | Record<string, string>;
};

const SelectFactory = ({
  control,
  name,
  label,
  des,
  placeholder,
  options,
  labelClassName,
}: SelectFactoryProps) => {
  const [items, setItems] = useState<ItemI[]>([]);

  useEffect(() => {
    const type = typeof options![0];

    let computeOption: ItemI[] = [];

    switch (type) {
      case "string":
        computeOption = options!.map((option) => ({
          label: option as Record<string, string>,
          value: option as Record<string, string>,
        }));
        break;
      case "object": {
        const key = Object.keys(options![0]);
        if (key.includes("_id")) {
          computeOption = options!.map(
            (option): ItemI => ({
              label: option.name,
              value: option._id,
            })
          );
        } else {
          computeOption = options!.map(
            (option): ItemI => ({
              label: option.label,
              value: option.value,
            })
          );
        }

        break;
      }
      default:
        computeOption = [];
        break;
    }
    setItems(computeOption);
  }, [options]);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => {
        return (
          <FormItem>
            <FormLabel className={labelClassName}>{label}</FormLabel>
            <FormControl>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger
                  className={cn(
                    "w-full py-6",
                    error &&
                      "shake border-destructive focus-visible:ring-destructive"
                  )}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {items?.map((option, index) => (
                    <SelectItem key={index} value={option.value as string}>
                      {option.label as string}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            {des && <FormDescription>{des}</FormDescription>}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default SelectFactory;
