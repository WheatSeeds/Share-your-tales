import { PALETTE } from "../../../assets/styles/palette";

type ButtonStateProps = {
  isError?: boolean;
  isSuccess?: boolean;
  isFocused?: boolean;
  isEditable?: boolean;
};

export const getInputState = ({
  isError = false,
  isSuccess = false,
  isFocused = false,
  isEditable = false,
}: ButtonStateProps) => {
  if (isEditable) return PALETTE["light"].textSecondary;
  if (isError) return PALETTE["light"].textNegative;
  if (isSuccess) return PALETTE["light"].textPositive;
  if (isFocused) return PALETTE["light"].textPrimary;
  return "#696969";
};
