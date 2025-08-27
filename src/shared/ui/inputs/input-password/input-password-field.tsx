import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import { BaseInputProps } from "../base-input/ui/base-input";
import { InputPassword } from "./input-password";

export function InputPasswordField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  ...props
}: UseControllerProps<T> & BaseInputProps) {
  const {
    field: { onChange, onBlur, value },
    fieldState: { error },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  return (
    <InputPassword
      {...props}
      value={value}
      onChangeText={onChange}
      onBlur={onBlur}
      errorMessage={error?.message}
    />
  );
}
