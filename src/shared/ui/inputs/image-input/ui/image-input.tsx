import React from "react";
import { Image, Pressable, Text, View } from "react-native";

import SvgCloudArrowUp from "../../../../assets/icons/components/cloud-arrow-up";
import SvgLoaderLargeDark from "../../../../assets/icons/components/loader-large-dark";
import { useImageUpload } from "../../../../hooks/use-image-upload/use-image-upload";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import Loader from "../../../buttons/utils/loader/ui/loader";
import { getStyles } from "./styles/get-styles";

type UploadPhotoProps = {
  onPhotoSelected?: (uri: string) => void;
};

const InputImage = ({ onPhotoSelected }: UploadPhotoProps) => {
  const { theme } = useTheme();
  const { root, text, content } = getStyles({ theme });
  const { uri, loading, pickAndUpload } = useImageUpload("POSTS");

  return (
    <Pressable onPress={() => pickAndUpload({}, onPhotoSelected)} style={root}>
      {loading ? (
        <Loader>
          <SvgLoaderLargeDark />
        </Loader>
      ) : uri ? (
        <Image source={{ uri }} style={root} />
      ) : (
        <View style={content}>
          <SvgCloudArrowUp />
          <Text style={text}>Upload your photo here</Text>
        </View>
      )}
    </Pressable>
  );
};

export default InputImage;
