import { createStackNavigator } from "@react-navigation/stack";

import MyPostsFeed from "../../../../../entities/feed/my-posts-feed/ui/my-posts-feed";
import CreatePostForm from "../../../../../features/post/create-post/ui/create-post-form";
import Header from "../../../../../widgets/header/ui/header";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { AppRoutes } from "../../../../navigation/app-routes";
import { MyPostsStackParamList } from "../types/types";
import { getStyles } from "./styles/get-styles";

const MyPostsStack = createStackNavigator<MyPostsStackParamList>();

export const MyPostsStackScreen = () => {
  const { theme } = useTheme();
  const { root } = getStyles({ theme });
  return (
    <MyPostsStack.Navigator screenOptions={{ cardStyle: { ...root } }}>
      <MyPostsStack.Screen
        name={AppRoutes.MyPostsFeed}
        component={MyPostsFeed}
        options={{
          header: () => <Header variant="primary" title="My posts" />,
        }}
      />
      <MyPostsStack.Screen
        name={AppRoutes.CreatePost}
        component={CreatePostForm}
      />
    </MyPostsStack.Navigator>
  );
};
