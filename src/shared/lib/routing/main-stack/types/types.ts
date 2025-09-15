import { AppRoutes } from "../../../../navigation/app-routes";

export type MainStackParamList = {
  [AppRoutes.MainFeed]: undefined;
  [AppRoutes.Tabbar]: undefined;
  [AppRoutes.PostDetails]: { postId: string };
  [AppRoutes.Profile]: undefined;
};

export type FavoritesStackParamList = {
  [AppRoutes.FavoritesFeed]: undefined;
};

export type MyPostsStackParamList = {
  [AppRoutes.MyPostsFeed]: undefined;
  [AppRoutes.CreatePost]: undefined;
};
