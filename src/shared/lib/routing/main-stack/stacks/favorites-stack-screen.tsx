import { createStackNavigator } from "@react-navigation/stack";

import FavoritesFeed from "../../../../../entities/feed/favorites-feed/ui/favorites-feed";
import Header from "../../../../../widgets/header/ui/header";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { AppRoutes } from "../../../../navigation/app-routes";
import { FavoritesStackParamList } from "../types/types";
import { getStyles } from "./styles/get-styles";

const FavoritesStack = createStackNavigator<FavoritesStackParamList>();

export const FavoritesStackScreen = () => {
  const { theme } = useTheme();
  const { root } = getStyles({ theme });
  return (
    <FavoritesStack.Navigator screenOptions={{ cardStyle: { ...root } }}>
      <FavoritesStack.Screen
        name={AppRoutes.FavoritesFeed}
        component={FavoritesFeed}
        options={{
          header: () => <Header variant="primary" title="Favorites" />,
        }}
      />
    </FavoritesStack.Navigator>
  );
};
