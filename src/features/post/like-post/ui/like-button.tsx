import React from "react";
import { Text, View } from "react-native";

import SvgHeart from "../../../../shared/assets/icons/components/heart";
import { useTheme } from "../../../../shared/hooks/use-theme/use-theme";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { useLikePost } from "../hooks/use-like-post";
import { getStyles } from "./styles/get-styles";

type LikeButtonProps = {
  likesCount: number;
  postId: string;
  isLiked: boolean;
};

const LikeButton = ({ likesCount, isLiked, postId }: LikeButtonProps) => {
  const { likeToggle } = useLikePost(postId, isLiked);
  const { theme } = useTheme();
  const { root, count } = getStyles({ theme });
  return (
    <View style={root}>
      <IconButton
        variant={"tertiary"}
        size={"extra_small"}
        icon={<SvgHeart />}
        onPress={() => likeToggle()}
      />
      <Text style={count}>{likesCount}</Text>
    </View>
  );
};

export default LikeButton;
