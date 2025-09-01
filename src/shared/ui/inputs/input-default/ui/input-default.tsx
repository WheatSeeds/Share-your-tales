import React, { forwardRef } from "react";
import { TextInput } from "react-native";

import { BaseInput, BaseInputProps } from "../../base-input/ui/base-input";

export const InputDefault = forwardRef<TextInput, BaseInputProps>(
  (props, ref) => {
    return <BaseInput {...props} ref={ref} />;
  },
);
