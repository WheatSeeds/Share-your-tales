import React from "react";
import { Image, View } from "react-native";

import SvgUser from "../../../assets/icons/components/user";
import { useTheme } from "../../../hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

type AvatarProps = {
  size: "large" | "medium" | "small";
  imageUrl?: string;
};

const ICON_SIZE = {
  large: 96,
  medium: 46,
  small: 23,
};

const Avatar = ({ size, imageUrl }: AvatarProps) => {
  const { theme } = useTheme();
  const styles = getStyles({ theme });
  const { root, image } = styles;
  const sizeStyle = styles[size];
  return (
    <View style={[root, sizeStyle]}>
      {imageUrl ? (
        <Image style={image} source={{ uri: imageUrl }} resizeMode="cover" />
      ) : (
        <SvgUser height={ICON_SIZE[size]} width={ICON_SIZE[size]} />
      )}
    </View>
  );
};

export default Avatar;
