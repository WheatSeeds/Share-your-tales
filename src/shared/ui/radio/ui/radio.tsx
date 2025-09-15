import React from "react";
import { Pressable, Text, View } from "react-native";

import { useTheme } from "../../../hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

export type RadioOption = {
  label: string;
  value: string;
};

export type RadioProps = {
  value: string;
  onChange: (val: string) => void;
  options: RadioOption[];
};

export const Radio = ({ value, onChange, options }: RadioProps) => {
  const { theme } = useTheme();
  const { root, checked, radio, checkedBg, uncheckedBg, label } = getStyles({
    theme,
  });
  return (
    <View style={root}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          style={radio}
        >
          <View style={value === option.value ? checkedBg : uncheckedBg}>
            {value === option.value && <View style={checked} />}
          </View>
          <Text style={label}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
};
