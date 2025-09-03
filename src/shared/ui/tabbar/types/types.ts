import { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import React from "react";
import { ViewStyle } from "react-native";

export type TabsConfig = {
  name: string;
  component: React.ComponentType<any>;
  label: string;
  Icon: React.ComponentType<{ fill: string }>;
};

export const tabBarOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarStyle: {
    width: "100%",
    paddingTop: 12,
    height: 81,
    elevation: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  } as ViewStyle,
};
