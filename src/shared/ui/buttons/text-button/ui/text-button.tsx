import React, { ReactNode } from "react";
import { Pressable, PressableProps, Text } from "react-native";

import { getButtonState } from "../../utils/get-button-state";
import { textButtonState, textButtonStyles } from "./styles/styles";

type ButtonProps = PressableProps & {
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  text?: string;
};

const TextButton = ({
  text,
  icon,
  disabled = false,
  variant = "primary",
  ...props
}: ButtonProps) => {
  return (
    <Pressable style={textButtonStyles.base} {...props}>
      {({ pressed }) => (
        <>
          {icon}
          <Text
            style={[
              textButtonState[
                getButtonState({
                  variant,
                  isLoading: false,
                  isDisable: !!disabled,
                  pressed,
                }) as keyof typeof textButtonState
              ],
              !icon && textButtonStyles.textDecoration,
              textButtonStyles.text,
            ]}
          >
            {text}
          </Text>
        </>
      )}
    </Pressable>
  );
};

export default TextButton;
