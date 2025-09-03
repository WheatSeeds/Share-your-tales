import { useState } from "react";

export type UseToggleProps = {
  isEnabled: boolean;
  onEnableToggle: () => void;
  onDisableToggle: () => void;
  onToggle: () => void;
};

export function useToggle(initialState = false): UseToggleProps {
  const [isEnabled, setIsEnabled] = useState<boolean>(() => initialState);

  const onToggle = () => setIsEnabled((state) => !state);
  const onDisableToggle = () => setIsEnabled(false);
  const onEnableToggle = () => setIsEnabled(true);

  return {
    isEnabled,
    onToggle,
    onDisableToggle,
    onEnableToggle,
  };
}
