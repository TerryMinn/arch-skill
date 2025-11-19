"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";
import { InputType } from "../Input-controller";

const ImageUploadFactory = ({
  control,
  name,
  label,
  des,
  imagePlaceHolder,
}: InputType) => {
  const [preview, setPreview] = useState<string>(
    imagePlaceHolder || "https://github.com/shadcn.png"
  );
  const [error, setError] = useState<string>("");
  const t = useTranslations("General");
  const handlePickImage = (
    field: ControllerRenderProps<FieldValues, string>
  ) => {
    setError(""); // Clear previous errors

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/png, image/jpeg, image/jpg";
    input.click();

    input.addEventListener("change", (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];

      if (!file) {
        console.log("No image selected.");
        return;
      }

      // Validate file type
      const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
      if (!allowedTypes.includes(file.type)) {
        setError("Please select a valid image file (PNG, JPG, or JPEG)");
        return;
      }

      // Validate file size (15MB = 15 * 1024 * 1024 bytes)
      const maxSize = 15 * 1024 * 1024; // 15MB in bytes
      if (file.size > maxSize) {
        setError("File size must be less than 15MB");
        return;
      }

      // If validation passes
      field.onChange(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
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
            <FormControl>
              <div className="flex justify-center items-center flex-col gap-3 w-fit">
                <Avatar className="size-24">
                  <AvatarImage src={previewUrl} />
                  <AvatarFallback>
                    {preview
                      .split("/")
                      .pop()
                      ?.split(".")[0]?.[0]
                      ?.toUpperCase() ?? "U"}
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
                  {t("imageRequirements")}
                </p>

                {/* Display validation error */}
                {error && (
                  <p className="text-destructive text-[12px] font-medium">
                    {error}
                  </p>
                )}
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
