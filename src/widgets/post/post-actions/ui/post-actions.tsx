import React from "react";
import { View } from "react-native";

import LikeButton from "../../../../features/post/like-post/ui/like-button";
import ShareButton from "../../../../features/post/share-post/ui/share-button";
import { styles } from "./styles/styles";

type PostActionsProps = {
  likesCount: number;
  postId: string;
  isLiked: boolean;
};

const PostActions = ({ likesCount, postId, isLiked }: PostActionsProps) => {
  return (
    <View style={styles.root}>
      <LikeButton likesCount={likesCount} isLiked={isLiked} postId={postId} />
      <ShareButton postId={postId} />
    </View>
  );
};

export default PostActions;
