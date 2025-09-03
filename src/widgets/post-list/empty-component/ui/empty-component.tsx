import React from "react";
import { Text, View } from "react-native";

import SvgOps from "../../../../shared/assets/icons/components/ops";
import { useTheme } from "../../../../shared/hooks/use-theme/use-theme";
import { getStyles } from "./styles/ui/get-styles";

type EmptyComponentProps = {
  text: string;
};

const EmptyComponent = ({ text }: EmptyComponentProps) => {
  const { theme } = useTheme();
  const { root, textStyles } = getStyles({ theme });
  return (
    <View style={root}>
      <SvgOps />
      <Text style={textStyles}>{text}</Text>
    </View>
  );
};

export default EmptyComponent;
