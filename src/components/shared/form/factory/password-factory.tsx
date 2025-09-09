import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { InputType } from "../Input-controller";

import { EyeClosedIcon, EyeIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const PasswordFactory = ({
  control,
  name,
  placeholder,
  des,
  label,
  horz,
}: InputType) => {
  const [show, setShow] = useState<boolean>(false);

  if (horz) {
    return (
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem className="grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1">
            <FormLabel className="col-span-2 text-end">{label}</FormLabel>
            <FormControl>
              <div
                tabIndex={0}
                className="col-span-4 flex justify-between items-center group focus-within:ring-1 focus-within:ring-ring border border-input rounded-md bg-transparent shadow-sm pr-2"
              >
                <Input
                  className="border-none outline-none shadow-none focus-visible:ring-0"
                  type={show ? "text" : "password"}
                  placeholder={placeholder}
                  {...field}
                />
                {show ? (
                  <EyeClosedIcon size={18} onClick={() => setShow(false)} />
                ) : (
                  <EyeIcon size={18} onClick={() => setShow(true)} />
                )}
              </div>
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
        <FormItem className="mt-3">
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <div
              tabIndex={0}
              className="flex justify-between items-center group focus-within:ring-1 focus-within:ring-ring border border-input rounded-md bg-transparent shadow-sm pr-2"
            >
              <Input
                className="border-none outline-none shadow-none focus-visible:ring-0"
                type={show ? "text" : "password"}
                placeholder={placeholder}
                {...field}
              />
              {show ? (
                <EyeClosedIcon size={18} onClick={() => setShow(false)} />
              ) : (
                <EyeIcon size={18} onClick={() => setShow(true)} />
              )}
            </div>
          </FormControl>
          {des && <FormDescription>{des}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default PasswordFactory;
