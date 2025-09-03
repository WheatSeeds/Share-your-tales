import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import ProfileForm from "../../../../features/profile/ui/profile-form";
import { PostDetails } from "../../../../pages/post-details/post-details";
import Header from "../../../../widgets/header/ui/header";
import { Tabbar } from "../../../ui/tabbar/ui/tabbar";
import { MainStackParamList } from "./types/types";

const Stack = createStackNavigator<MainStackParamList>();
const MainStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, title: "" }}>
      <Stack.Screen name="Tabbar" component={Tabbar} />
      <Stack.Screen
        name="PostDetails"
        component={PostDetails}
        options={{
          headerShown: true,
          header: () => <Header variant={"secondary"} title={"123"} />,
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileForm}
        options={{
          headerShown: true,
          header: () => <Header variant={"secondary"} title={"Profile"} />,
        }}
      />
    </Stack.Navigator>
  );
};

export default MainStackScreen;
