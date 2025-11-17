"use client";
import { FileImage, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";

interface CustomFileInputProps {
  name: string;
  label?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<any>;
  description?: string;
}

export const CustomFileInput = ({
  name,
  label = "QR Code Image",
  form,
  description,
}: CustomFileInputProps) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = form;
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const error = errors[name]?.message as string;

  const qrValue = watch(name);

  const t = useTranslations("General");

  useEffect(() => {
    if (typeof qrValue === "string" && qrValue) {
      setPreviewUrl(qrValue);
    } else if (qrValue instanceof File) {
      const url = URL.createObjectURL(qrValue);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [qrValue]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        return;
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      setValue(name, file, { shouldValidate: true });
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      if (file.size > 10 * 1024 * 1024) {
        return;
      }
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setValue(name, file, { shouldValidate: true });
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  useEffect(() => {
    return () => {
      // Only revoke object URLs, not external URLs
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className=" w-full">
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
      )}

      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer mt-3
          ${
            previewUrl
              ? "border-primary bg-primary/5"
              : error
                ? "border-destructive bg-destructive/5"
                : "border-muted-foreground/25 hover:border-muted-foreground/50"
          }`}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/jpg"
          className="hidden"
        />

        {previewUrl ? (
          <div className="relative inline-block">
            <div className="w-32 h-32 mx-auto border rounded-lg bg-white flex items-center justify-center">
              <img
                src={previewUrl}
                alt="QR Code Preview"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-center">
              {error ? (
                <FileImage className="h-10 w-10 text-destructive" />
              ) : (
                <Upload className="h-10 w-10 text-muted-foreground" />
              )}
            </div>
            <div>
              <p
                className={`text-sm font-medium ${error ? "text-destructive" : "text-foreground"}`}
              >
                {description || "Upload here"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Drag & drop or click to upload
              </p>
              <p className="text-xs text-muted-foreground">
                {t("imageRequirements")}
              </p>
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};
