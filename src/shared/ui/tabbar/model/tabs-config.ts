import SvgBookmark from "../../../assets/icons/components/bookmark";
import SvgHome from "../../../assets/icons/components/home";
import SvgPhoto from "../../../assets/icons/components/photo";
import { FavoritesStackScreen } from "../../../lib/routing/main-stack/stacks/favorites-stack-screen";
import { MainStackScreen } from "../../../lib/routing/main-stack/stacks/main-stack-screen";
import { MyPostsStackScreen } from "../../../lib/routing/main-stack/stacks/my-posts-stack-screen";
import { TabsConfig } from "../types/types";

export const tabsConfig: TabsConfig[] = [
  {
    name: "Main",
    component: MainStackScreen,
    label: "Main",
    Icon: SvgHome,
  },
  {
    name: "Favorites",
    component: FavoritesStackScreen,
    label: "Favorites",
    Icon: SvgBookmark,
  },
  {
    name: "My-posts",
    component: MyPostsStackScreen,
    label: "My posts",
    Icon: SvgPhoto,
  },
];
