import React from "react";
import { Text, View } from "react-native";

import SvgHeart from "../../../../shared/assets/icons/components/heart";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { useLikePost } from "../hooks/use-like-post";
import { styles } from "./styles/styles";

type LikeButtonProps = {
  likesCount: number;
  postId: string;
  isLiked: boolean;
};

const LikeButton = ({ likesCount, isLiked, postId }: LikeButtonProps) => {
  const { likeToggle } = useLikePost(postId, isLiked);
  return (
    <View style={styles.root}>
      <IconButton
        variant={"tertiary"}
        size={"extra_small"}
        icon={<SvgHeart />}
        onPress={() => likeToggle()}
      />
      <Text style={styles.count}>{likesCount}</Text>
    </View>
  );
};

export default LikeButton;
