import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { InputType } from "../Input-controller";
import { Input } from "@/components/ui/input";

const InputFactory = ({
  control,
  name,
  placeholder,
  label,
  des,
  type,
  horz,
}: InputType) => {
  if (horz) {
    return (
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem className="grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1">
            <FormLabel className="col-span-2 text-end">{label}</FormLabel>
            <FormControl>
              <Input
                type={type}
                placeholder={placeholder}
                className="col-span-4"
                autoComplete="off"
                {...field}
              />
            </FormControl>
            {des && <FormDescription>{des}</FormDescription>}
            <FormMessage className="col-span-4 col-start-3" />
          </FormItem>
        )}
      />
    );
  }
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input type={type} placeholder={placeholder} {...field} />
          </FormControl>
          {des && <FormDescription>{des}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputFactory;
