import React, { useState } from "react";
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
    field: { onChange, value },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  const [imageUri, setImageUri] = useState(value || "");

  const handlePhotoSelected = (uri: string) => {
    setImageUri(uri);
    onChange(uri);
  };

  return (
    <InputImage
      {...props}
      imageUri={imageUri}
      onPhotoSelected={handlePhotoSelected}
    />
  );
}
