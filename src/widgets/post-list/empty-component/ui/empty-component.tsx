import React from "react";
import { Text, View } from "react-native";

import SvgOps from "../../../../shared/assets/icons/components/ops";
import { styles } from "./styles/ui/styles";

type EmptyComponentProps = {
  text: string;
};

const EmptyComponent = ({ text }: EmptyComponentProps) => {
  return (
    <View style={styles.root}>
      <SvgOps />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default EmptyComponent;
