import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import SvgCloudArrowUp from "../../../../assets/icons/components/cloud-arrow-up";
import SvgLoaderLargeDark from "../../../../assets/icons/components/loader-large-dark";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { uploadImage } from "../../../../utils/upload-image";
import { getStyles } from "./styles/get-styles";

type UploadPhotoProps = {
  onPhotoSelected?: (uri: string) => void;
  imageUri?: string;
};

const InputImage = ({
  onPhotoSelected,
  imageUri: initialUri,
}: UploadPhotoProps) => {
  const [imageUri, setImageUri] = useState(initialUri || "");
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const { root, text, content } = getStyles({ theme });
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled && result.assets[0].uri) {
      const localUri = result.assets[0].uri;
      try {
        setLoading(true);
        const response = await fetch(localUri);
        const blob = await response.blob();
        const fileName = localUri.split("/").pop() || "image.jpg";
        const file = new File([blob], fileName, { type: blob.type });

        const uploadedUrl = await uploadImage(file, "POSTS");

        setImageUri(uploadedUrl);
        onPhotoSelected?.(uploadedUrl);
      } catch (error) {
        console.error("Upload failed", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Pressable onPress={pickImage} style={root}>
      {loading ? (
        <SvgLoaderLargeDark />
      ) : imageUri ? (
        <Image source={{ uri: imageUri }} style={root} />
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
