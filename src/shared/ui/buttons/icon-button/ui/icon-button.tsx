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

type IconButtonProps = {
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
  isDisable = false,
  onPress,
  style,
  ...props
}: IconButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => [
        iconButtonBgState[
          getButtonState({
            variant,
            isLoading: false,
            isDisable,
            isDelete: false,
            pressed,
          }) as keyof typeof iconButtonBgState
        ],
        iconButtonSize[size],
        iconButtonStyles.base,
        style,
      ]}
      disabled={isDisable}
      onPress={onPress}
      {...props}
    >
      {({ pressed }) =>
        icon &&
        React.cloneElement(icon, {
          fill: iconButtonState[
            getButtonState({
              variant,
              isLoading: false,
              isDisable,
              isDelete: false,
              pressed,
            }) as keyof typeof iconButtonState
          ],
        })
      }
    </Pressable>
  );
};
