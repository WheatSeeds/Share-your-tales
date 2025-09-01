import { FlashList } from "@shopify/flash-list";
import React, { ReactElement } from "react";
import { ViewStyle } from "react-native";

import Post from "../../../entities/post/ui/post";
import type { PostModel } from "../../../shared/api/types";

type PostsListProps = {
  data?: PostModel[];
  onEndReached?: () => void;
  style?: ViewStyle;
  emptyComponent?: ReactElement;
};

const PostsList = ({
  data,
  onEndReached,
  style,
  emptyComponent,
}: PostsListProps) => {
  return (
    <FlashList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Post postId={item.id} variant={"preview"} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      contentContainerStyle={style}
      ListEmptyComponent={emptyComponent}
    />
  );
};

export default PostsList;
