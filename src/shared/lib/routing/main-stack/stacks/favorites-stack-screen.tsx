import { createStackNavigator } from "@react-navigation/stack";

import FavoritesFeed from "../../../../../entities/feed/favorites-feed/ui/favorites-feed";
import Header from "../../../../../widgets/header/ui/header";
import { FavoritesStackParamList } from "../types/types";

const FavoritesStack = createStackNavigator<FavoritesStackParamList>();

export const FavoritesStackScreen = () => (
  <FavoritesStack.Navigator>
    <FavoritesStack.Screen
      name="FavoritesFeed"
      component={FavoritesFeed}
      options={{
        header: () => <Header variant={"primary"} title={"Favorites"} />,
      }}
    />
  </FavoritesStack.Navigator>
);
