import { TextStyle, ViewStyle } from "react-native";

import { Theme } from "../../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type Variant = "primary" | "secondary";
export type ButtonStatus = "initial" | "pressed" | "disabled";

type GetStylesProps = {
  variant: Variant;
  status: ButtonStatus;
  hasIcon: boolean;
  theme: Theme;
};

export const getStyles = ({
  variant,
  status,
  hasIcon,
  theme,
}: GetStylesProps) => {
  const { textButtonState, textButtonStyles } = createStyles(theme);

  const container: ViewStyle[] = [textButtonStyles.base];

  const textStyles: TextStyle[] = [
    textButtonStyles.text,
    textButtonState[`${variant}_${status}`],
    !hasIcon ? textButtonStyles.textDecoration : {},
  ];

  return { container, textStyles };
};
