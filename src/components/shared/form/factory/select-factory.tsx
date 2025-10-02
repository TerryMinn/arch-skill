import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ChevronDownIcon } from "lucide-react";
import { Control, FieldValues } from "react-hook-form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
  placeholder,
  options,
 
}:  SelectFactoryProps) => {
  return  <FormField
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              <div className='relative w-max'>
                <FormControl>
                  <Select
                    {...field}
                  >
                    <SelectTrigger className="w-[180px] capitalize">
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                 <SelectContent>
                     {options.map((item) => (
                      <SelectItem className="capitalize" key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                 </SelectContent>
                  </Select>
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