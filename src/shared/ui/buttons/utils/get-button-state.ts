type ButtonStateProps = {
  variant: string;
  isLoading?: boolean;
  isDisable?: boolean;
  isDelete?: boolean;
  pressed?: boolean;
};

export const getButtonState = ({
  variant,
  isLoading,
  isDisable,
  isDelete,
  pressed,
}: ButtonStateProps) => {
  if (isDisable) return `${variant}_disabled`;
  if (isLoading) return `${variant}_loading`;
  if (isDelete) return `${variant}_delete`;
  if (pressed) return `${variant}_pressed`;
  return `${variant}_initial`;
};
