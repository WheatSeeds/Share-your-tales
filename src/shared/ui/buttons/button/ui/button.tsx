import React from "react";
import { Pressable, PressableProps, Text, View } from "react-native";

import { getLoaderComponent } from "../../utils/get-button-loader";
import { getButtonState } from "../../utils/get-button-state";
import Loader from "../../utils/loader/ui/loader";
import {
  buttonSize,
  buttonState,
  buttonStyles,
  buttonText,
} from "./styles/styles";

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

  return (
    <Pressable
      style={({ pressed }) => {
        const state = getButtonState({
          variant,
          isLoading,
          isDisable: !!disabled,
          pressed,
        }) as keyof typeof buttonState;

        return [buttonSize[size], buttonStyles.base, buttonState[state]];
      }}
      {...props}
    >
      {({ pressed }) => {
        const textState = getButtonState({
          variant: "text",
          isLoading,
          isDisable: !!disabled,
          pressed,
        }) as keyof typeof buttonText;

        return isLoading ? (
          <Loader>
            <View>
              <LoaderComponent />
            </View>
          </Loader>
        ) : (
          <Text style={[buttonText.text, buttonText[textState]]}>{text}</Text>
        );
      }}
    </Pressable>
  );
};

export default Button;
