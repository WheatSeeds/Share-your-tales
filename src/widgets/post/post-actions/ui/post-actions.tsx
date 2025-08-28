import React from "react";
import { View } from "react-native";

import LikeButton from "../../../../features/post/like-post/ui/like-button";
import ShareButton from "../../../../features/post/share-post/ui/share-button";
import { styles } from "./styles/styles";

type PostActionsProps = {
  likesCount: number;
};

const PostActions = ({ likesCount }: PostActionsProps) => {
  return (
    <View style={styles.root}>
      <LikeButton likesCount={likesCount} />
      <ShareButton />
    </View>
  );
};

export default PostActions;
