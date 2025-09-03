import { createStackNavigator } from "@react-navigation/stack";

import MainFeed from "../../../../../entities/feed/main-feed/ui/main-feed";
import Header from "../../../../../widgets/header/ui/header";
import { MainStackParamList } from "../types/types";

const MainStack = createStackNavigator<MainStackParamList>();

export const MainStackScreen = () => (
  <MainStack.Navigator>
    <MainStack.Screen
      name="MainFeed"
      component={MainFeed}
      options={{
        header: () => <Header variant={"primary"} />,
      }}
    />
  </MainStack.Navigator>
);
