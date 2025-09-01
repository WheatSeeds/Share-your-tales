import React, { useState } from "react";
import { Pressable, StyleProp, Text, View, ViewStyle } from "react-native";

import { styles } from "./styles/styles";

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

  const handlePress = (value: string) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <View style={[styles.root, style]}>
      {tabs.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Pressable
            key={tab.value}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => handlePress(tab.value)}
          >
            <Text
              style={[
                isActive ? styles.tabTextActive : styles.tabText,
                styles.text,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default Tabs;
