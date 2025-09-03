import React, { ReactElement } from "react";
import { Pressable, StyleProp, ViewStyle } from "react-native";
import { SvgProps } from "react-native-svg";

import { getButtonState } from "../../utils/get-button-state";
import {
  iconButtonBgState,
  iconButtonSize,
  iconButtonState,
  iconButtonStyles,
} from "./styles/styles";

type IconButtonProps = PressableProps & {
  size: "large" | "medium" | "small" | "extra_small";
  variant: "primary" | "secondary" | "tertiary";
  icon?: ReactElement<SvgProps>;
  isDisable?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export const IconButton = ({
  variant,
  size,
  icon,
  disabled = false,
  ...props
}: IconButtonProps) => {
  const buttonState = (pressed: boolean) =>
    getButtonState({
      variant,
      isLoading: false,
      isDisable: !!disabled,
      pressed,
    }) as keyof typeof iconButtonState;

  return (
    <Pressable
      style={({ pressed }) => [
        iconButtonBgState[buttonState(pressed)],
        iconButtonSize[size],
        iconButtonStyles.base,
        style,
      ]}
      {...props}
    >
      {({ pressed }) =>
        React.cloneElement(icon, {
          fill: iconButtonState[buttonState(pressed)],
        })
      }
    </Pressable>
  );
};
