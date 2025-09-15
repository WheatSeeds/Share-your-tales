import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import { ImageCrop } from "./image-crop";

type ImageCropFieldProps<T extends FieldValues> = UseControllerProps<T> & {
  size?: "small" | "medium" | "large";
};

export function ImageCropField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  size = "large",
  ...props
}: ImageCropFieldProps<T>) {
  const {
    field: { onChange },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  const handleAvatarSelected = (uri: string) => {
    onChange(uri);
  };

  return <ImageCrop {...props} size={size} onChange={handleAvatarSelected} />;
}
