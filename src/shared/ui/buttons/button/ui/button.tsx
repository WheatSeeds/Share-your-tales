import React from "react";
import { Pressable, Text, View } from "react-native";

import { getLoaderComponent } from "../../utils/get-button-loader";
import { getButtonState } from "../../utils/get-button-state";
import Loader from "../../utils/loader/ui/loader";
import {
  buttonSize,
  buttonState,
  buttonStyles,
  buttonText,
} from "./styles/styles";

type ButtonProps = {
  size: "small" | "medium" | "large";
  variant: "primary" | "secondary";
  isDelete?: boolean;
  text?: string;
  isLoading?: boolean;
  isDisable?: boolean;
  onPress?: () => void;
};

const Button = ({
  text,
  isLoading = false,
  isDisable = false,
  onPress,
  size,
  variant,
  isDelete = false,
}: ButtonProps) => {
  const LoaderComponent = getLoaderComponent({ size, theme: "light" });
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisable || isLoading}
      style={({ pressed }) => [
        buttonSize[size],
        buttonStyles.base,
        buttonState[
          getButtonState({
            variant,
            isLoading,
            isDisable,
            isDelete,
            pressed,
          }) as keyof typeof buttonState
        ],
      ]}
    >
      {({ pressed }) =>
        isLoading ? (
          <Loader>
            <View>
              <LoaderComponent />
            </View>
          </Loader>
        ) : (
          <Text
            style={[
              buttonText.text,
              buttonText[
                getButtonState({
                  variant: "text",
                  isLoading,
                  isDisable,
                  isDelete,
                  pressed,
                }) as keyof typeof buttonText
              ],
            ]}
          >
            {text}
          </Text>
        )
      }
    </Pressable>
  );
};

export default Button;
