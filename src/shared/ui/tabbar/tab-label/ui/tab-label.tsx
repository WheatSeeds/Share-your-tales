import React from "react";
import { Text } from "react-native";

import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

type TabLabelProps = {
  label: string;
  focused: boolean;
};
export const TabLabel = ({ label, focused }: TabLabelProps) => {
  const { theme } = useTheme();
  const { root, focusedColor, defaultColor } = getStyles({ theme });
  return (
    <Text style={[root, focused ? focusedColor : defaultColor]}>{label}</Text>
  );
};
