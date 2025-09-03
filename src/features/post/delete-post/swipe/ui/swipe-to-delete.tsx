import React from "react";
import { View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

import { GetMyPostsDocument } from "../../../../../entities/feed/my-posts-feed/api/get-my-posts.generated";
import DeleteButton from "../../../../../shared/ui/buttons/delete-button/ui/delete-button";
import { useDeletePostMutation } from "../../api/delete-post.generated";
import { getStyles } from "./styles/get-styles";

type SwipeToDeleteProps = {
  children: React.ReactNode;
  postId: string;
};

export const SwipeToDelete = ({ children, postId }: SwipeToDeleteProps) => {
  const [deletePost] = useDeletePostMutation({
    variables: { id: postId },
    refetchQueries: [GetMyPostsDocument],
  });
  const { root } = getStyles({});

  const renderRightActions = () => (
    <View style={root}>
      <DeleteButton onPress={deletePost} />
    </View>
  );

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
      {children}
    </Swipeable>
  );
};
