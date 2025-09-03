type ButtonStateProps = {
  isLoading?: boolean;
  isDisable?: boolean;
  pressed?: boolean;
};

export const getButtonState = ({
  isLoading,
  isDisable,
  pressed,
}: ButtonStateProps) => {
  if (isDisable) return `disabled`;
  if (isLoading) return `loading`;
  if (pressed) return `pressed`;
  return `initial`;
};
