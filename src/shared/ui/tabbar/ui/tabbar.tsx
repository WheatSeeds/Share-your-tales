import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PALETTE } from "../../../assets/styles/palette";
import { tabsConfig } from "../model/tabs-config";
import { TabLabel } from "../tab-label/ui/tab-label";
import { tabBarOptions } from "../types/types";

const Tab = createBottomTabNavigator();

export const Tabbar = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        ...tabBarOptions,
        tabBarStyle: [
          tabBarOptions.tabBarStyle,
          { paddingBottom: insets.bottom, height: 66 + insets.bottom },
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
                  focused
                    ? PALETTE["light"].textPositive
                    : PALETTE["light"].textTertiary
                }
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};
