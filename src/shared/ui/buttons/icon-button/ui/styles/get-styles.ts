import { ViewStyle } from "react-native";

import { Theme } from "../../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "large" | "medium" | "small" | "extra_small";
export type ButtonStatus = "initial" | "pressed" | "disabled";

type GetStylesProps = {
  variant: Variant;
  size: Size;
  status: ButtonStatus;
  theme: Theme;
};

export const getStyles = ({ variant, size, status, theme }: GetStylesProps) => {
  const {
    iconButtonSize,
    iconButtonBgState,
    iconButtonIcon,
    iconButtonStyles,
  } = createStyles(theme);

  const container: ViewStyle[] = [
    iconButtonBgState[`${variant}_${status}`],
    iconButtonSize[size],
    iconButtonStyles.base,
  ];

  const iconColor = iconButtonIcon[`${variant}_${status}`];

  return { container, iconColor };
};
