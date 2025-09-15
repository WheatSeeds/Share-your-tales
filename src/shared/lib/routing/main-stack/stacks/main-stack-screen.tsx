import { createStackNavigator } from "@react-navigation/stack";

import MainFeed from "../../../../../entities/feed/main-feed/ui/main-feed";
import Header from "../../../../../widgets/header/ui/header";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { AppRoutes } from "../../../../navigation/app-routes";
import { MainStackParamList } from "../types/types";
import { getStyles } from "./styles/get-styles";

const MainStack = createStackNavigator<MainStackParamList>();

export const MainStackScreen = () => {
  const { theme } = useTheme();
  const { root } = getStyles({ theme });
  return (
    <MainStack.Navigator screenOptions={{ cardStyle: { ...root } }}>
      <MainStack.Screen
        name={AppRoutes.MainFeed}
        component={MainFeed}
        options={{
          header: () => <Header variant="primary" />,
        }}
      />
    </MainStack.Navigator>
  );
};
