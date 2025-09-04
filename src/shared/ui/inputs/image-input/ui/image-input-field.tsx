import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import InputImage from "./image-input";

type InputImageFieldProps<T extends FieldValues> = UseControllerProps<T>;

export function InputImageField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  ...props
}: InputImageFieldProps<T>) {
  const {
    field: { onChange },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handlePhotoSelected = (uri: string) => {
    onChange(uri);
  };

  return <InputImage {...props} onPhotoSelected={handlePhotoSelected} />;
}
