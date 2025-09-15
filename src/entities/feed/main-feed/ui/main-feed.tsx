import React from "react";
import { View } from "react-native";

import { PostFilterType } from "../../../../shared/api/types";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import Tabs, { TabItem } from "../../../../shared/ui/tabs/ui/tabs";
import { usePosts } from "../model/hooks/use-posts";
import { styles } from "./styles/styles";

const MainFeed = () => {
  const tabs: TabItem[] = [
    { label: "Top", value: PostFilterType.Top },
    { label: "New", value: PostFilterType.New },
  ];
  const { posts, currentFilter, setCurrentFilter, onEndReached } = usePosts();

  return (
    <View style={styles.root}>
      <Tabs
        tabs={tabs}
        defaultValue={currentFilter}
        onChange={(value) => setCurrentFilter(value as PostFilterType)}
        style={styles.tabs}
      />
      <PostList data={posts} style={styles.list} onEndReached={onEndReached} />
    </View>
  );
};
export default MainFeed;
