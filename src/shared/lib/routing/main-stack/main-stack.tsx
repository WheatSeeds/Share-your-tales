import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import { Tabbar } from "../../../ui/tabbar/ui/tabbar";

const Stack = createStackNavigator();

const MainStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, title: "" }}>
      <Stack.Screen name="Tabbar" component={Tabbar} />
    </Stack.Navigator>
  );
};

export default MainStackScreen;
