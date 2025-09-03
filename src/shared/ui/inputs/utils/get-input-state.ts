import { Theme } from "../../../lib/theme/types/types";

type ButtonStateProps = {
  isError?: boolean;
  isSuccess?: boolean;
  isFocused?: boolean;
  isEditable?: boolean;
  theme: Theme;
};

export const getInputState = ({
  isError = false,
  isSuccess = false,
  isFocused = false,
  isEditable = false,
  theme,
}: ButtonStateProps) => {
  if (isEditable) return theme.color.textSecondary;
  if (isError) return theme.color.textNegative;
  if (isSuccess) return theme.color.textPositive;
  if (isFocused) return theme.color.textPrimary;
  return "#696969";
};
