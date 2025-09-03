import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../../../hooks/use-theme/use-theme";
import { tabsConfig } from "../model/tabs-config";
import { TabLabel } from "../tab-label/ui/tab-label";
import { tabBarOptions } from "../types/types";

const Tab = createBottomTabNavigator();

export const Tabbar = () => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        ...tabBarOptions,
        tabBarStyle: [
          tabBarOptions.tabBarStyle,
          {
            paddingBottom: insets.bottom,
            height: 66 + insets.bottom,
            backgroundColor: theme.color.bgPrimary,
          },
        ],
      }}
    >
      {tabsConfig.map(({ name, component, label, Icon }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarLabel: ({ focused }) => (
              <TabLabel label={label} focused={focused} />
            ),
            tabBarIcon: ({ focused }) => (
              <Icon
                fill={
                  focused ? theme.color.textPositive : theme.color.textTertiary
                }
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};
