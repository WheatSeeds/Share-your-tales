import { useCallback, useState } from "react";

export type UseToggleProps = {
  isEnable: boolean;
  onEnableToggle: () => void;
  onDisableToggle: () => void;
  onToggle: () => void;
};

export function useToggle(initialState = false): UseToggleProps {
  const [isEnable, setIsEnable] = useState<boolean>(() => initialState);

  const onToggle = useCallback(() => {
    setIsEnable((state) => !state);
  }, []);
  const onDisableToggle = useCallback(() => setIsEnable(false), []);
  const onEnableToggle = useCallback(() => setIsEnable(true), []);
  return {
    isEnable,
    onToggle,
    onDisableToggle,
    onEnableToggle,
  };
}
