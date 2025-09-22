import React from "react";
import { Pressable, PressableProps, Text, View } from "react-native";

import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getLoaderComponent } from "../../utils/get-button-loader";
import { getButtonState } from "../../utils/get-button-state";
import Loader from "../../utils/loader/ui/loader";
import { getStyles } from "./styles/get-styles";

type ButtonProps = PressableProps & {
  size: "small" | "medium" | "large";
  variant: "primary" | "secondary";
  text?: string;
  isLoading?: boolean;
};

const Button = ({
  text,
  isLoading = false,
  disabled = false,
  size,
  variant,
  ...props
}: ButtonProps) => {
  const LoaderComponent = getLoaderComponent({ size, theme: "light" });
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => {
        const { container } = getStyles({
          theme,
          variant,
          size,
          status: getButtonState({
            isLoading: isLoading,
            isDisable: !!disabled,
            pressed,
          }),
        });

        return container;
      }}
      {...props}
    >
      {({ pressed }) => {
        const { textStyles } = getStyles({
          theme,
          variant,
          size,
          status: getButtonState({
            isLoading: isLoading,
            isDisable: !!disabled,
            pressed,
          }),
        });

        return isLoading ? (
          <Loader>
            <View>
              <LoaderComponent />
            </View>
          </Loader>
        ) : (
          <Text style={textStyles}>{text}</Text>
        );
      }}
    </Pressable>
  );
};

export default Button;
