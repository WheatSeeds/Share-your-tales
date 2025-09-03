import React, { ReactNode } from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  Text,
  ViewStyle,
} from "react-native";

import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getButtonState } from "../../utils/get-button-state";
import { ButtonStatus, getStyles } from "./styles/get-styles";

type TextButtonProps = PressableProps & {
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  text?: string;
  style?: StyleProp<ViewStyle>;
};

const TextButton = ({
  text,
  icon,
  disabled = false,
  variant = "primary",
  style,
  ...props
}: TextButtonProps) => {
  const { theme } = useTheme();
  return (
    <Pressable
      style={({ pressed }) => {
        const { container } = getStyles({
          theme,
          variant,
          hasIcon: !!icon,
          style,
          status: getButtonState({
            isLoading: false,
            isDisable: !!disabled,
            pressed,
          }) as ButtonStatus,
        });
        return container;
      }}
      {...props}
    >
      {({ pressed }) => {
        const { textStyles } = getStyles({
          theme,
          variant,
          hasIcon: !!icon,
          status: getButtonState({
            isLoading: false,
            isDisable: !!disabled,
            pressed,
          }) as ButtonStatus,
        });

        return (
          <>
            {icon}
            <Text style={textStyles}>{text}</Text>
          </>
        );
      }}
    </Pressable>
  );
};

export default TextButton;
