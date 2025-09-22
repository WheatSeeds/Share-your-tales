import { TextStyle, ViewStyle } from "react-native";

import { Theme } from "../../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type Variant = "primary" | "secondary";
type Size = "large" | "medium" | "small";
export type ButtonStatus = "initial" | "pressed" | "loading" | "disabled";

type GetStylesProps = {
  theme: Theme;
  variant: Variant;
  size: Size;
  status: ButtonStatus;
};

export const getStyles = ({ theme, variant, size, status }: GetStylesProps) => {
  const { buttonSize, buttonState, buttonStyles, buttonText } =
    createStyles(theme);

  const container: ViewStyle[] = [
    buttonStyles.base,
    buttonSize[size],
    buttonState[`${variant}_${status}`],
  ];

  const content: ViewStyle[] = [buttonStyles.content];

  const textStyles: TextStyle[] = [
    buttonText.text,
    buttonText[`text_${status}`],
  ];

  return { container, content, textStyles };
};
