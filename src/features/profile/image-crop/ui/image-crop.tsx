import React from "react";
import { View } from "react-native";

import SvgCamera from "../../../../shared/assets/icons/components/camera";
import { useImageUpload } from "../../../../shared/hooks/use-image-upload/use-image-upload";
import Avatar from "../../../../shared/ui/avatar/ui/avatar";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { getStyles } from "./styles/get-styles";

type ImageCropProps = {
  size?: "small" | "medium" | "large";
  onChange?: (uri: string) => void;
};

export const ImageCrop = ({ size = "large", onChange }: ImageCropProps) => {
  const { root, btn } = getStyles();
  const { uri, loading, pickAndUpload } = useImageUpload("AVATARS");
  return (
    <View style={root}>
      <Avatar size={size} imageUrl={uri || ""} />
      <IconButton
        size="medium"
        variant="primary"
        icon={<SvgCamera />}
        onPress={() =>
          pickAndUpload({ allowsEditing: true, aspect: [1, 1] }, onChange)
        }
        style={btn}
        disabled={loading}
      />
    </View>
  );
};
