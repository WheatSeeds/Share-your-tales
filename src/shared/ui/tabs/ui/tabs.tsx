import React, { useState } from "react";
import { Pressable, StyleProp, Text, View, ViewStyle } from "react-native";

import { useTheme } from "../../../hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

export type TabItem = {
  label: string;
  value: string;
};

export type TabsProps = {
  tabs: TabItem[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  style?: StyleProp<ViewStyle>;
};

const Tabs = ({ tabs, defaultValue, onChange, style }: TabsProps) => {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.value);
  const { theme } = useTheme();
  const { root, tabStyles, text, tabText, tabTextActive, tabActive } =
    getStyles({
      theme,
      style,
    });
  const handlePress = (value: string) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <View style={root}>
      {tabs.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Pressable
            key={tab.value}
            style={[tabStyles, isActive && tabActive]}
            onPress={() => handlePress(tab.value)}
          >
            <Text style={[isActive ? tabTextActive : tabText, text]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default Tabs;
