import { FlashList } from "@shopify/flash-list";
import React, { ReactElement } from "react";
import { ViewStyle } from "react-native";

import Post from "../../../entities/post/ui/post";
import { SwipeToDelete } from "../../../features/post/delete-post/swipe/ui/swipe-to-delete";
import type { PostModel } from "../../../shared/api/types";

type PostsListProps = {
  data?: PostModel[];
  onEndReached?: () => void;
  style?: ViewStyle;
  emptyComponent?: ReactElement;
  isSwipe?: boolean;
};

const PostsList = ({
  data,
  onEndReached,
  style,
  emptyComponent,
  isSwipe = false,
}: PostsListProps) => {
  return (
    <FlashList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) =>
        isSwipe ? (
          <SwipeToDelete postId={item.id}>
            <Post postId={item.id} variant="preview" />
          </SwipeToDelete>
        ) : (
          <Post postId={item.id} variant="preview" />
        )
      }
      onEndReached={onEndReached}
      onEndReachedThreshold={0.1}
      contentContainerStyle={style}
      ListEmptyComponent={emptyComponent}
    />
  );
};

export default PostsList;
