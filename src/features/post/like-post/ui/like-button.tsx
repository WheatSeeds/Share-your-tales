import React from "react";
import { Text, View } from "react-native";

import SvgHeart from "../../../../shared/assets/icons/components/heart";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { styles } from "./styles/styles";

type LikeButtonProps = {
  likesCount: number;
};

const LikeButton = ({ likesCount }: LikeButtonProps) => {
  return (
    <View style={styles.root}>
      <IconButton
        variant={"tertiary"}
        size={"extra_small"}
        icon={<SvgHeart />}
      />
      <Text style={styles.count}>{likesCount}</Text>
    </View>
  );
};

export default LikeButton;
