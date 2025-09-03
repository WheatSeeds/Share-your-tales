import React, { useState } from "react";
import { View } from "react-native";

import { PostFilterType } from "../../../../shared/api/types";
import { useTheme } from "../../../../shared/hooks/use-theme/use-theme";
import Button from "../../../../shared/ui/buttons/button/ui/button";
import Tabs, { TabItem } from "../../../../shared/ui/tabs/ui/tabs";
import PostList from "../../../../widgets/post-list/ui/post-list";
import { useGetPostsQuery } from "../api/get-posts.generated";
import { styles } from "./styles/styles";

const MainFeed = () => {
  const [currentFilter, setCurrentFilter] = useState<PostFilterType>(
    PostFilterType.Top,
  );
  const tabs: TabItem[] = [
    { label: "Top", value: PostFilterType.Top },
    { label: "New", value: PostFilterType.New },
  ];
  const { data } = useGetPostsQuery({
    variables: {
      type: currentFilter,
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });
  const { toggleTheme } = useTheme();
  const posts = data?.posts.data || [];
  return (
    <View style={styles.root}>
      <Button size={"large"} variant={"primary"} onPress={toggleTheme} />
      <Tabs
        tabs={tabs}
        defaultValue={currentFilter}
        onChange={(value) => setCurrentFilter(value as PostFilterType)}
        style={styles.tabs}
      />
      <PostList data={posts} style={styles.list} />
    </View>
  );
};

export default MainFeed;
