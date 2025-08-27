import React, { ReactNode } from "react";
import { Pressable, Text } from "react-native";

import { getButtonState } from "../../utils/get-button-state";
import { textButtonState, textButtonStyles } from "./styles/styles";

type ButtonProps = {
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  text?: string;
  isDisable?: boolean;
  onPress?: () => void;
};

const TextButton = ({
  text,
  icon,
  isDisable = false,
  onPress,
  variant = "primary",
}: ButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisable}
      style={textButtonStyles.base}
    >
      {({ pressed }) => (
        <>
          {icon}
          <Text
            style={[
              textButtonState[
                getButtonState({
                  variant,
                  isLoading: false,
                  isDisable,
                  isDelete: false,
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
