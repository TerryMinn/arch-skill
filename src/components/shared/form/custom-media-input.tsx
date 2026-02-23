"use client";
import { FileImage, FileVideo, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { UseFormReturn } from "react-hook-form";

interface CustomMediaInputProps {
  name: string;
  label?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<any>;
  description?: string;
  maxSizeMb?: number;
  accept?: string;
}

type PreviewType = "image" | "video" | null;

const getPreviewTypeFromUrl = (url: string): PreviewType => {
  const cleanUrl = url.split("?")[0]?.split("#")[0]?.toLowerCase() ?? "";
  const isVideo =
    cleanUrl.endsWith(".mp4") ||
    cleanUrl.endsWith(".webm") ||
    cleanUrl.endsWith(".ogg") ||
    cleanUrl.endsWith(".mov") ||
    cleanUrl.endsWith(".m4v");

  return isVideo ? "video" : "image";
};

export const CustomMediaInput = ({
  name,
  label = "Media",
  form,
  description,
  maxSizeMb = 10,
  accept = "image/*,video/*",
}: CustomMediaInputProps) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = form;
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<PreviewType>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const error = errors[name]?.message as string;

  const mediaValue = watch(name);

  useEffect(() => {
    if (typeof mediaValue === "string" && mediaValue) {
      setPreviewUrl(mediaValue);
      setPreviewType(getPreviewTypeFromUrl(mediaValue));
    } else if (mediaValue instanceof File) {
      const url = URL.createObjectURL(mediaValue);
      setPreviewUrl(url);
      setPreviewType(
        mediaValue.type.startsWith("video/") ? "video" : "image",
      );
    } else {
      setPreviewUrl(null);
      setPreviewType(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [mediaValue]);

  const setFileValue = (file: File) => {
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    if (!isImage && !isVideo) {
      return;
    }

    if (file.size > maxSizeMb * 1024 * 1024) {
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setPreviewType(isVideo ? "video" : "image");

    setValue(name, file, { shouldValidate: true });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileValue(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      setFileValue(file);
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
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer mt-3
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
          accept={accept}
          className="hidden"
        />

        {previewUrl ? (
          <div className="relative mx-auto max-w-xs">
            {previewType === "video" ? (
              <div className="w-full aspect-video border rounded-xl bg-black/90 overflow-hidden">
                <video
                  src={previewUrl}
                  controls
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-full aspect-square border rounded-xl bg-white overflow-hidden">
                <img
                  src={previewUrl}
                  alt="Media Preview"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-center gap-2">
              {error ? (
                <>
                  <FileImage className="h-10 w-10 text-destructive" />
                  <FileVideo className="h-10 w-10 text-destructive" />
                </>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-muted-foreground" />
                </>
              )}
            </div>
            <div>
              <p
                className={`text-sm font-medium ${error ? "text-destructive" : "text-foreground"}`}
              >
                {description || "Upload image or video"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Drag & drop or click to upload
              </p>
              <p className="text-xs text-muted-foreground">
                Images or videos up to {maxSizeMb}MB
              </p>
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};
