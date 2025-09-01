import React, { forwardRef } from "react";
import { TextInput } from "react-native";

import { useToggle } from "../../../hooks/use-toggle/use-toggle";
import { BaseInput, BaseInputProps } from "../base-input/ui/base-input";
import { SecureButton } from "./secure-button";

export const InputPassword = forwardRef<TextInput, BaseInputProps>(
  ({ errorMessage, ...props }, ref) => {
    const { isEnabled, onToggle } = useToggle();
    return (
      <BaseInput
        {...props}
        ref={ref}
        secureTextEntry={isEnabled}
        errorMessage={errorMessage}
        contentRight={
          <SecureButton isSecured={isEnabled} onPress={() => onToggle()} />
        }
      />
    );
  },
);
