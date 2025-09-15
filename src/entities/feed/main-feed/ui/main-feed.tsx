import React, { useState } from "react";
import { View } from "react-native";

import { PostFilterType } from "../../../../shared/api/types";
import { useScroll } from "../../../../shared/hooks/use-scroll/use-scroll";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import Tabs, { TabItem } from "../../../../shared/ui/tabs/ui/tabs";
import { useGetPostsQuery } from "../api/get-posts.generated";
import { styles } from "./styles/styles";

const MainFeed = () => {
  const tabs: TabItem[] = [
    { label: "Top", value: PostFilterType.Top },
    { label: "New", value: PostFilterType.New },
  ];
  const [currentFilter, setCurrentFilter] = useState<PostFilterType>(
    PostFilterType.Top,
  );
  const { data, fetchMore } = useGetPostsQuery({
    variables: {
      type: currentFilter,
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = data?.posts.data || [];
  const cursor = data?.posts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { type: currentFilter, limit: 10 },
  });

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
