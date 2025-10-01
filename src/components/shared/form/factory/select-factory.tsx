import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ChevronDownIcon } from "lucide-react";
import { Control, FieldValues } from "react-hook-form";

export type SelectFactoryProps<T extends FieldValues = FieldValues> = {
  label?: string;
  placeholder?: string;
  control: Control<T>;
  name: keyof T;
  des?: string;
  options : string[]
};


const SelectFactory = ({
  control,
  name,
  label,
  des,
  options
 
}:  SelectFactoryProps) => {
  return  <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              <div className='relative w-max'>
                <FormControl>
                  <select
                    className={cn(
                      buttonVariants({ variant: 'outline' }),
                      'w-[200px] appearance-none font-normal capitalize',
                      'dark:bg-background dark:hover:bg-background'
                    )}
                    {...field}
                  >
                    {options.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <ChevronDownIcon className='absolute end-3 top-2.5 h-4 w-4 opacity-50' />
              </div>
                         {des && <FormDescription>{des}</FormDescription>}

              <FormMessage />
            </FormItem>
          )}
        />;
}

export default SelectFactory;   