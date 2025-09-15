import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import ProfileForm from "../../../../features/profile/ui/profile-form";
import { PostDetails } from "../../../../pages/post-details/post-details";
import Header from "../../../../widgets/header/ui/header";
import Menu from "../../../../widgets/menu/ui/menu";
import { AppRoutes } from "../../../navigation/app-routes";
import { Tabbar } from "../../../ui/tabbar/ui/tabbar";
import { MainStackParamList } from "./types/types";

const Stack = createStackNavigator<MainStackParamList>();
const Drawer = createDrawerNavigator();

const MainStackScreen = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        overlayColor: "transparent",
        drawerStyle: {
          width: 288,
          backgroundColor: "transparent",
        },
      }}
      drawerContent={() => <Menu />}
    >
      <Drawer.Screen name={AppRoutes.MainStack}>
        {() => (
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              title: "",
            }}
          >
            <Stack.Screen name={AppRoutes.Tabbar} component={Tabbar} />
            <Stack.Screen
              name={AppRoutes.PostDetails}
              component={PostDetails}
              options={{
                headerShown: true,
                header: () => <Header variant="secondary" title="123" />,
              }}
            />
            <Stack.Screen
              name={AppRoutes.Profile}
              component={ProfileForm}
              options={{
                headerShown: true,
                header: () => <Header variant="secondary" title="Profile" />,
              }}
            />
          </Stack.Navigator>
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
};

export default MainStackScreen;
