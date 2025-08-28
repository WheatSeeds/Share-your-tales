import { createStackNavigator } from "@react-navigation/stack";

import MyPostsFeed from "../../../../../entities/feed/my-posts-feed/ui/my-posts-feed";
import Header from "../../../../../widgets/header/ui/header";
import { MyPostsStackParamList } from "../types/types";

const MyPostsStack = createStackNavigator<MyPostsStackParamList>();

export const MyPostsStackScreen = () => (
  <MyPostsStack.Navigator>
    <MyPostsStack.Screen
      name="MyPostsFeed"
      component={MyPostsFeed}
      options={{
        header: () => <Header variant={"primary"} title={"My posts"} />,
      }}
    />
  </MyPostsStack.Navigator>
);
