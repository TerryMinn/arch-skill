"use client";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { InputType } from "../Input-controller";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";

const ImageUploadFactory = ({ control, name, label, des }: InputType) => {
  const [preview, setPreview] = useState<string>(
    "https://github.com/shadcn.png"
  );

  const handlePickImage = (
    field: ControllerRenderProps<FieldValues, string>
  ) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.click();

    input.addEventListener("change", (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        field.onChange(file);
        // preview
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        //
      } else {
        console.log("No image selected.");
      }
    });
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        let previewUrl;
        if (field.value != undefined) {
          previewUrl =
            typeof field.value == "string" ? field.value || preview : preview;
        } else {
          previewUrl = preview;
        }

        return (
          <FormItem>
            {/* <FormLabel>{label}</FormLabel> */}
            <FormControl>
              <div className="flex justify-center items-center flex-col gap-3  w-fit">
                <Avatar className="size-24">
                  <AvatarImage src={previewUrl} />
                  <AvatarFallback>
                    {preview.split("/").pop()?.split(".")[0][0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button
                  type="button"
                  onClick={handlePickImage.bind(null, field)}
                  variant={"outline"}
                >
                  {label}
                </Button>
                <p className="text-muted-foreground text-[12px]">
                  JPG, PNG or GIF (max 5MB)
                </p>
              </div>
            </FormControl>
            {des && <FormDescription>{des}</FormDescription>}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default ImageUploadFactory;
