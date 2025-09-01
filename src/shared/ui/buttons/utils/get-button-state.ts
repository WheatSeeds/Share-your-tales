type ButtonStateProps = {
  variant: string;
  isLoading?: boolean;
  isDisable?: boolean;
  pressed?: boolean;
};

export const getButtonState = ({
  variant,
  isLoading,
  isDisable,
  pressed,
}: ButtonStateProps) => {
  if (isDisable) return `${variant}_disabled`;
  if (isLoading) return `${variant}_loading`;
  if (pressed) return `${variant}_pressed`;
  return `${variant}_initial`;
};
