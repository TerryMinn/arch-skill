"use client";

import { Control, FieldValues } from "react-hook-form";
import { CheckBox, Input, Password, Select, Textarea } from "./factory";
import CommandInputFactory from "./factory/command-input-factory";
import ImageUploadFactory from "./factory/image-upload-factory";

export type InputType<T extends FieldValues = FieldValues> = {
  type?:
    | "email"
    | "password"
    | "text"
    | "checkbox"
    | "textarea"
    | "image"
    | "select"
    | "command-input"
    | "number";
  label?: string;
  placeholder?: string;
  control: Control<T>;
  name: keyof T;
  des?: string;
  checkLP?: "left" | "right";
  row?: number;
  horz?: boolean;
  options?: Record<string, string>[];
  labelClassName?: string;
  onCreate?: (value: string) => void;
  pending?: boolean;
  imagePlaceHolder?: string;
};

const InputController = <T extends FieldValues>({
  type,
  options,
  ...props
}: InputType<T>) => {
  const renderInput = ({ type, control, name, ...props }: InputType<T>) => {
    switch (type) {
      case "select":
        return (
          <Select
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
            options={options || []}
          />
        );
      case "email":
        return (
          <Input
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      case "password":
        return (
          <Password
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      case "checkbox":
        return (
          <CheckBox
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      case "textarea":
        return (
          <Textarea
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      case "image":
        return (
          <ImageUploadFactory
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      case "command-input":
        return (
          <CommandInputFactory
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
      default:
        return (
          <Input
            {...props}
            control={control as Control<FieldValues>}
            name={name as string}
          />
        );
    }
  };

  return <>{renderInput({ type, ...props })}</>;
};

export default InputController;
