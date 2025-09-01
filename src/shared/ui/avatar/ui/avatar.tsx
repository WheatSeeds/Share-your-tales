import React from "react";
import { Image, View } from "react-native";

import SvgUser from "../../../assets/icons/components/user";
import { styles } from "./styles/styles";

type AvatarProps = {
  size: "large" | "medium" | "small";
  imageUrl?: string;
};

const IconSize = {
  large: 96,
  medium: 46,
  small: 23,
};

const Avatar = ({ size, imageUrl }: AvatarProps) => {
  return (
    <View style={[styles.root, styles[size]]}>
      {!imageUrl ? (
        <Image
          style={styles.image}
          source={{ uri: imageUrl }}
          resizeMode="cover"
        />
      ) : (
        <SvgUser height={IconSize[size]} width={IconSize[size]} />
      )}
    </View>
  );
};

export default Avatar;
