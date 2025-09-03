import React, { ReactElement } from "react";
import { Pressable, PressableProps } from "react-native";
import { SvgProps } from "react-native-svg";

import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getButtonState } from "../../utils/get-button-state";
import { ButtonStatus, getStyles } from "./styles/get-styles";

type IconButtonProps = PressableProps & {
  size: "large" | "medium" | "small" | "extra_small";
  variant: "primary" | "secondary" | "tertiary";
  icon: ReactElement<SvgProps>;
};

export const IconButton = ({
  size,
  variant,
  icon,
  disabled = false,
  ...props
}: IconButtonProps) => {
  const { theme } = useTheme();
  return (
    <Pressable
      style={({ pressed }) => {
        const { container } = getStyles({
          theme,
          variant,
          size,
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
        const { iconColor } = getStyles({
          theme,
          variant,
          size,
          status: getButtonState({
            isLoading: false,
            isDisable: !!disabled,
            pressed,
          }) as ButtonStatus,
        });

        return React.cloneElement(icon, { fill: iconColor });
      }}
    </Pressable>
  );
};
